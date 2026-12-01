import {t} from './i18n.mjs';
import {categoryLabels} from './recommendations-model.mjs';
const node=document.querySelector('#recommendation-menu');
if(node){
 const options=document.querySelector('#recommendation-options');
 function render(){options.replaceChildren(...(window.REONA_RECOMMENDATION_CATEGORIES||[]).map(id=>{const a=document.createElement('a');a.className='source-option';a.href='recommendations.html#category/'+id;a.textContent=t(categoryLabels[id]);return a;}));}
 render();window.addEventListener('reona-language-change',render);
}
if(document.body.classList.contains('recommendations-page')){
 const options=document.querySelector('#source-options');
 function render(){options.innerHTML=window.ReoNaSourceMenu.links(window.REONA_DATA.works,null,'index.html#source/');}
 render();window.addEventListener('reona-language-change',render);
}
