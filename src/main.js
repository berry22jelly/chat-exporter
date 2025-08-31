import './ui/dialogue'
import { innerHtml } from './ui/panel';
import {exportCurrentChat} from './exporters/chatgpt/main'
import { GM_addElement, GM_registerMenuCommand } from 'vite-plugin-monkey/dist/client';
function chatexportgen(){
    exportCurrentChat().then((resultJson)=>{
        toolDialogue.getElementsByTagName('textarea')[0].value = JSON.stringify(resultJson);

    })

}

const toolDialogue = document.createElement("chat-exporter-modal")

toolDialogue.innerHTML = innerHtml

toolDialogue.getElementsByTagName("button")[0].onclick=()=>{chatexportgen()}
document.body.appendChild(toolDialogue)

GM_registerMenuCommand("show",()=>{toolDialogue.show()})