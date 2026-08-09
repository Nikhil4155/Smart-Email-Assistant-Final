console.log("Email Writer Extension - Content Script Loaded");

const API_BASE = 'http://localhost:8080';

function createButton(label, className, tooltip) {
   const button = document.createElement('div');
   button.className = `T-I J-J5-Ji aoO v7 T-I-atl L3 ${className}`;
   button.style.marginRight = '8px';
   button.innerHTML = label;
   button.setAttribute('role', 'button');
   button.setAttribute('data-tooltip', tooltip);
   return button;
}

function getEmailContent() {
    const selectors = [
        '.h7',
        '.a3s.aiL',
        '.gmail_quote',
        '[role="presentation"]'
    ];
    for (const selector of selectors) {
        const content = document.querySelector(selector);
        if (content) {
            return content.innerText.trim();
        }
    }
    return '';
}

function getComposeBox() {
    return document.querySelector('[role="textbox"][g_editable="true"]');
}

function getDraftText() {
    const box = getComposeBox();
    return box ? box.innerText.trim() : '';
}

function findComposeToolbar() {
    const selectors = [
        '.btC',
        '.aDh',
        '[role="toolbar"]',
        '.gU.Up'
    ];
    for (const selector of selectors) {
        const toolbar = document.querySelector(selector);
        if (toolbar) {
            return toolbar;
        }
    }
    return null;
}

async function callBackend(endpoint, payload) {
    const response = await fetch(`${API_BASE}/api/email/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error('API Request Failed');
    return response.text();
}

function removeGroomOverlay() {
    const existing = document.querySelector('.ai-groom-overlay');
    if (existing) existing.remove();
    document.removeEventListener('click', handleOutsideClick, true);
}

function handleOutsideClick(e) {
    const overlay = document.querySelector('.ai-groom-overlay');
    if (overlay && !overlay.contains(e.target) && !e.target.closest('.ai-groom-button')) {
        removeGroomOverlay();
    }
}

function showGroomPreview(originalText, groomedText, onApply) {
    removeGroomOverlay();

    const box = getComposeBox();
    if (!box) return;

    const overlay = document.createElement('div');
    overlay.className = 'ai-groom-overlay';
    overlay.innerHTML = `
        <div class="groom-header">AI groom preview</div>
        <div class="groom-label">Original</div>
        <div class="groom-col groom-original"></div>
        <div class="groom-label">Groomed</div>
        <div class="groom-col groom-corrected"></div>
        <div class="groom-actions">
            <button class="groom-cancel" type="button">Cancel</button>
            <button class="groom-apply" type="button">Apply</button>
        </div>
    `;
    overlay.querySelector('.groom-original').textContent = originalText;
    overlay.querySelector('.groom-corrected').textContent = groomedText;

    const rect = box.getBoundingClientRect();
    overlay.style.left = `${rect.left + window.scrollX}px`;
    overlay.style.top = `${rect.top + window.scrollY - 10}px`;
    overlay.style.transform = 'translateY(-100%)';

    document.body.appendChild(overlay);

    overlay.querySelector('.groom-cancel').addEventListener('click', removeGroomOverlay);
    overlay.querySelector('.groom-apply').addEventListener('click', () => {
        onApply(groomedText);
        removeGroomOverlay();
    });

    setTimeout(() => document.addEventListener('click', handleOutsideClick, true), 0);
}

function injectButtons() {
    document.querySelectorAll('.ai-reply-button, .ai-groom-button').forEach(b => b.remove());
    removeGroomOverlay();

    const toolbar = findComposeToolbar();
    if (!toolbar) {
        console.log("Toolbar not found");
        return;
    }

    console.log("Toolbar found, creating AI buttons");

    // --- AI Reply button ---
    const replyBtn = createButton('AI Reply', 'ai-reply-button', 'Generate AI Reply');
    replyBtn.addEventListener('click', async () => {
        try {
            replyBtn.innerHTML = 'Generating...';
            replyBtn.style.pointerEvents = 'none';

            const emailContent = getEmailContent();
            const generatedReply = await callBackend('generate', {
                emailContent: emailContent,
                tone: "professional"
            });

            const composeBox = getComposeBox();
            if (composeBox) {
                composeBox.focus();
                document.execCommand('insertText', false, generatedReply);
            } else {
                console.error('Compose box was not found');
            }
        } catch (error) {
            console.error(error);
            alert('Failed to generate reply');
        } finally {
            replyBtn.innerHTML = 'AI Reply';
            replyBtn.style.pointerEvents = 'auto';
        }
    });

    // --- AI Groom button ---
    const groomBtn = createButton('AI Groom', 'ai-groom-button', 'Fix grammar and clarity');
    groomBtn.addEventListener('click', async () => {
        try {
            groomBtn.innerHTML = 'Grooming...';
            groomBtn.style.pointerEvents = 'none';

            const draft = getDraftText();
            if (!draft) {
                alert('Write something in the compose box first');
                return;
            }

            const groomed = await callBackend('groom', { emailContent: draft });

            showGroomPreview(draft, groomed, (finalText) => {
                const box = getComposeBox();
                if (box) {
                    box.focus();
                    document.execCommand('selectAll', false, null);
                    document.execCommand('insertText', false, finalText);
                }
            });
        } catch (error) {
            console.error(error);
            alert('Failed to groom text');
        } finally {
            groomBtn.innerHTML = 'AI Groom';
            groomBtn.style.pointerEvents = 'auto';
        }
    });

    toolbar.insertBefore(groomBtn, toolbar.firstChild);
    toolbar.insertBefore(replyBtn, toolbar.firstChild);
}

const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
        const addedNodes = Array.from(mutation.addedNodes);
        const hasComposeElements = addedNodes.some(node =>
            node.nodeType === Node.ELEMENT_NODE &&
            (node.matches('.aDh, .btC, [role="dialog"]') || node.querySelector('.aDh, .btC, [role="dialog"]'))
        );

        if (hasComposeElements) {
            console.log("Compose Window Detected");
            setTimeout(injectButtons, 500);
        }
    }
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});