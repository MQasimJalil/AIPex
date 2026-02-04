import { JSDOM } from 'jsdom';

const dom = new JSDOM(`<!DOCTYPE html><body><div id="content"></div></body>`, {
  runScripts: "dangerously",
  resources: "usable"
});

const { document, NodeFilter, Node } = dom.window;
global.document = document;
global.NodeFilter = NodeFilter;
global.Node = Node;
global.window = dom.window;

// Setup text content that LOOKS like HTML but is just text
// This mimics user input or text on a page that shouldn't be executed
document.getElementById('content')!.textContent = "Safe Text <img src=x onerror=\"console.log('XSS EXECUTED')\">";

// Mock console.log
let xssTriggered = false;
const originalConsoleLog = console.log;
dom.window.console.log = (msg: string) => {
    if (msg === 'XSS EXECUTED') {
        xssTriggered = true;
    }
    originalConsoleLog(msg);
};

// VULNERABLE FUNCTION
function highlightTextInline(selector: string, searchText: string) {
    const elements = document.querySelectorAll(selector);

    const highlightInTextNode = (textNode: any) => {
        const text = textNode.textContent || '';
        if (!text.trim()) return;

        const pattern = new RegExp(searchText, 'gi');
        const matches = text.match(pattern);
        if (!matches) return;

        // VULNERABLE CODE
        const highlightedText = text.replace(pattern, (match: string) => {
        return `<span class="aipex-text-highlight" data-highlight-text="${searchText}">${match}</span>`;
        });

        const wrapper = document.createElement('span');
        wrapper.innerHTML = highlightedText; // <--- VULNERABLE

        if (textNode.parentNode) {
        textNode.parentNode.insertBefore(wrapper, textNode);
        textNode.parentNode.removeChild(textNode);
        }
    };

    const processElement = (element: Element) => {
        const walker = document.createTreeWalker(
        element,
        NodeFilter.SHOW_TEXT,
        null
        );

        const textNodes: any[] = [];
        let node;
        while (node = walker.nextNode()) {
        textNodes.push(node);
        }

        for (const textNode of textNodes) {
        highlightInTextNode(textNode);
        }
    };

    elements.forEach(element => {
        processElement(element);
    });
}

// Run
highlightTextInline('#content', 'Safe');

const container = document.getElementById('content');
const images = container?.querySelectorAll('img');

if (images && images.length > 0) {
    console.log("⚠️  Vulnerability CONFIRMED: The text payload became an <img> element.");
} else {
    console.log("✅  Safe: The payload remained text.");
}
console.log("HTML:", container?.innerHTML);
