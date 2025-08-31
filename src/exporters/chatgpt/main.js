// 假设你的数据存储在 data 变量中
//const data = /* 粘贴你给的 JSON 数据 */;

import { NotChatPage } from "../../exceptions/main";

var ChatGPTAPIURL = "https://chatgpt.com/backend-api/conversation/";
var session = null;



async function fetchSession() {
    const _response = await fetch("/api/auth/session")
    if (!_response.ok) {
        throw new Error(_response.statusText)
    }
    session = (await _response.json())['accessToken'];
}
await fetchSession();

export async function exportCurrentChat() {
    const isChatPage = true;

    if (!isChatPage) { throw new NotChatPage("") }

    const chatUUID = window.location.pathname.split("/").at(-1);


    let messages = await (await fetch(
        ChatGPTAPIURL + chatUUID,
        {
            "credentials": "include",
            "headers": {
                "Authorization": "Bearer " + session,
            },
            "method": "GET",
        }
    )).json();
    return _extractConversation(messages);
}

// 展平函数
function _extractConversation(data) {
    const mapping = data.mapping;
    const currentNodeId = data.current_node;

    // 沿着 current_node 向上回溯，找到整条对话链
    let chain = [];
    let nodeId = currentNodeId;

    while (nodeId) {
        const node = mapping[nodeId];
        if (node && node.message) {
            const role = node.message.author.role;
            const textParts = node.message.content?.parts || [];
            const content = textParts.join("\n").trim();

            // 只保存非空消息
            if (content) {
                chain.push({
                    role,
                    content
                });
            }
        }
        nodeId = node.parent; // 回溯到父节点
    }

    // 因为是从最后往前回溯的，所以要翻转
    return chain.reverse();
}
