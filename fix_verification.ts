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

// SAFE IMPLEMENTATION
function highlightTextInlineSafe(selector: string, searchText: string) {
    const elements = document.querySelectorAll(selector);

    const highlightInTextNode = (textNode: any) => {
        const text = textNode.textContent || '';
        if (!text.trim()) return;

        // Use regex to find matches
        const pattern = new RegExp(searchText, 'gi');

        // If no matches, do nothing
        if (!pattern.test(text)) return;

        // Reset last index
        pattern.lastIndex = 0;

        const fragment = document.createDocumentFragment();
        let lastIndex = 0;
        let match;

        while ((match = pattern.exec(text)) !== null) {
            // Append text before the match
            const beforeMatch = text.substring(lastIndex, match.index);
            if (beforeMatch) {
                fragment.appendChild(document.createTextNode(beforeMatch));
            }

            // Create highlight element
            const span = document.createElement('span');
            span.className = 'aipex-text-highlight';
            span.setAttribute('data-highlight-text', searchText);
            span.textContent = match[0];
            fragment.appendChild(span);

            lastIndex = pattern.lastIndex;
        }

        // Append remaining text
        const remaining = text.substring(lastIndex);
        if (remaining) {
            fragment.appendChild(document.createTextNode(remaining));
        }

        // Replace text node with fragment
        if (textNode.parentNode) {
            textNode.parentNode.replaceChild(fragment, textNode);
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

// Run the safe function
highlightTextInlineSafe('#content', 'Safe');

const container = document.getElementById('content');
const images = container?.querySelectorAll('img');

if (images && images.length > 0) {
    console.log("⚠️  Vulnerability PERSISTS: The text payload became an <img> element.");
} else {
    console.log("✅  Safe: The payload remained text.");
}
console.log("HTML:", container?.innerHTML);
