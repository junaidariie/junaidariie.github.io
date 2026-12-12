const skills = [
  ['LLMs & agents','Transformers,LangChain,LangGraph,Tool calling,Multi-agent systems,LoRA,QLoRA,PEFT,Hugging Face,Ragas,BERTScore,GGUF,llama.cpp'],
  ['Search & retrieval','RAG,FAISS,Pinecone,BM25,TF-IDF,Embeddings,Reciprocal rank fusion,Cross-encoder reranking'],
  ['Machine learning & vision','PyTorch,TensorFlow,Scikit-learn,XGBoost,NLP,Computer vision,YOLO,ResNet,EfficientNet,ConvNeXt,Grad-CAM,BiLSTM,ONNX Runtime,FP16'],
  ['Programming & data','Python,C++,SQL,MySQL,SQLite,Pandas,NumPy,Data cleaning,Exploratory analysis,Statistical analysis,HTML,CSS,JavaScript'],
  ['APIs & deployment','FastAPI,Streamlit,Docker,REST APIs,Server-sent events,GitHub Actions,CI/CD,AWS EC2,AWS S3,Hugging Face Spaces,GitHub Pages'],
  ['Development & testing','Git,GitHub,pytest,Postman,Google Colab,Jupyter Notebook,VS Code,Kaggle']
]
const socials = [
  ['GitHub','https://github.com/junaidariie','<path fill="currentColor" stroke="none" d="M12 .8a11.5 11.5 0 0 0-3.6 22.42c.58.1.78-.25.78-.55v-2.14c-3.2.69-3.87-1.36-3.87-1.36-.53-1.32-1.28-1.67-1.28-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.35.95.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.29 1.18-3.1-.11-.29-.51-1.47.12-3.06 0 0 .96-.31 3.16 1.18A11 11 0 0 1 12 6.32c.98 0 1.95.13 2.87.39 2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.77.12 3.06.74.81 1.18 1.84 1.18 3.1 0 4.41-2.68 5.38-5.24 5.67.42.36.78 1.06.78 2.14v3.17c0 .3.21.66.79.55A11.5 11.5 0 0 0 12 .8Z"/>'],
  ['LinkedIn','https://www.linkedin.com/in/junaid-linkin/','<rect x="2" y="2" width="20" height="20" rx="3" fill="currentColor" stroke="none"/><path stroke="#080d14" stroke-linecap="butt" stroke-width="2.6" d="M7 10v8m4-8v8m0-4c0-4.5 6-5.5 6 0v4"/><circle cx="7" cy="6.7" r="1.45" fill="#080d14" stroke="none"/>'],
  ['Hugging Face','https://huggingface.co/junaid17','<path d="M3 13a9.2 9.2 0 1 1 18 0M9 20q3 1 6 0M9 12q3 4 6 0"/><circle cx="8.5" cy="9" r=".6"/><circle cx="15.5" cy="9" r=".6"/><path d="M8 21q-4 0-7-5l.6-1.5 3 1-1-3 1-1 5 5m6.4 4.5q4 0 7-5l-.6-1.5-3 1 1-3-1-1-5 5"/>'],
  ['Instagram','https://www.instagram.com/junaidariie/','<rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.6"/><circle cx="17.75" cy="6.25" r=".65"/>']
]

const featured = [
  {
    id:'finai', name:'FinAI', group:'genai',
    title:'Financial Q&A with a fine-tuned language model',
    summary:'Fine-tuning Qwen for financial Q&A reduced perplexity by 27.4% on held-out examples.',
    stack:['QLoRA','Qwen2.5','Pinecone','LangGraph','Ragas'],
    repo:'FinAI', demo:'https://youtu.be/H0qx3JrcYv8', demoLabel:'Watch demo',
    problem:'A financial assistant needs to interpret the question and find the figures that support an answer. I tested those two tasks separately.',
    method:'I fine-tuned Qwen2.5-1.5B with QLoRA. For questions about reports, I merged BM25 keyword matches and Pinecone vector search results with reciprocal rank fusion. A cross-encoder then reranked passages before generation.',
    outcome:'On held-out examples, perplexity dropped from 1.90 to 1.38 and BERTScore F1 rose from 0.9178 to 0.9596. On a separate 20-question document test, Ragas scored context recall at 1.00 and faithfulness at 0.71. Finding the relevant evidence didn’t guarantee the model used it correctly.'
  },
  {
    id:'aether', name:'Aether AI', group:'genai',
    title:'Multi-agent legal research across PDFs and the web',
    summary:'A team of AI agents compares legal documents and links answers back to the relevant pages.',
    stack:['LangGraph','FastAPI','Pinecone','BM25'],
    repo:'Aether-AI',demo:'https://aether-ai-iota-sand.vercel.app/',
    problem:'A question about a contract might call for a quote from one page, a comparison across files or research beyond the uploaded documents.',
    method:'I used a router to select a model pool based on request complexity. A LangGraph supervisor can answer directly or delegate to a specialist. The document agent merges vector and keyword matches, then reranks them before writing an answer.',
    outcome:'The reader can check the document and page behind a claim. When the documents alone are insufficient, the web agent can look for additional sources. Legal conclusions still need review against current primary sources.'
  },
  {
    id:'damagelens', name:'DamageLens AI', group:'vision',
    title:'Vehicle damage detection with visual explanations',
    summary:'A six-class image classifier reached 84.13% accuracy. Heatmaps show which regions influenced each prediction.',
    stack:['YOLO','PyTorch','ConvNeXt','Grad-CAM','ONNX'],
    repo:'DamageLensAI',demo:'https://damage-lens-ai.vercel.app/',
    problem:'Identifying the damaged area of a car and classifying its condition are distinct problems. I wanted to inspect the evidence behind both predictions.',
    method:'YOLO locates damage. I compared classifiers for normal, broken and crushed vehicles viewed from the front or rear. My fusion model combines EfficientNetV2-S and ConvNeXt-Small. Grad-CAM highlights the image regions that influenced the classification.',
    outcome:'The fusion model achieved 84.13% accuracy and 83.48% F1 on my evaluation set. Half precision reduced its size from 270 MB to 135 MB. I exported the models to ONNX and served inference through FastAPI.'
  },
  {
    id:'riskguard', name:'RiskGuard AI', group:'ml',
    title:'Credit risk scoring with an interpretable model',
    summary:'A credit scoring pipeline trained on more than 50,000 records identified 81% of defaults in evaluation.',
    stack:['Scikit-learn','Logistic regression','FastAPI','LangGraph'],
    repo:'Credit-Risk-Model',demo:'https://cred-risk-model-frontend.vercel.app/auth',
    problem:'In a dataset with relatively few defaults, high overall accuracy can hide missed cases. I focused on how many actual defaults the model caught.',
    method:'I compared logistic regression, random forest and XGBoost. I chose logistic regression because I could inspect how each feature affected the log odds of default. The scorecard maps the resulting probability onto a project-specific scale from 300 to 900.',
    outcome:'At the selected threshold of 0.85, default-class recall was 0.81 and F1 was 0.78. A separate assistant handles follow-up questions by text or voice.'
  },
  {
    id:'cineai', name:'CineAI', group:'ml',
    title:'Movie recommendations using plot and review data',
    summary:'Hybrid search recommends movies by plot, while sentiment analysis shows how viewers responded.',
    stack:['FAISS','TF-IDF','BiLSTM','LangGraph'],
    repo:'CineAI',demo:'https://junaidariie.github.io/CineAI/',
    problem:'Two films can have similar plots even when their descriptions share very few words. At other times, the exact words in a description matter.',
    method:'I combined TF-IDF keyword matching with an embedding index in FAISS. A separate BiLSTM analyzes sentiment in viewer reviews.',
    outcome:'Users can compare keyword, semantic and hybrid recommendations, inspect review sentiment and listen to generated summaries before deciding what to watch.'
  },
  {
    id:'healthcare', name:'Healthcare AI', group:'ml',
    title:'Insurance premium estimates with a voice advisor',
    summary:'Two age-specific models estimate health insurance premiums. A voice assistant explains the estimates.',
    stack:['XGBoost','Linear regression','FastAPI','LangChain','Tavily'],
    repo:'ml-healthcare-insourance-cost-prediction',demo:'https://junaidariie.github.io/healthcare-app-frontend/',
    problem:'I wanted to estimate monthly and annual insurance premiums and give users a way to ask why their estimates differed.',
    method:'Using 50,000 records, I compared linear regression, ridge regression and XGBoost for two age groups. I evaluated the models with R², MAE and RMSE, then selected linear regression for ages 25 and under and XGBoost for older applicants.',
    outcome:'FastAPI returns the annual and monthly estimates. A conversational assistant accepts voice or text, keeps track of follow-up questions and can use Tavily to search the web for additional context.'
  }
]

const additional = [
  {
    "id": "cortexsearch",
    "name": "CortexSearch",
    "group": "ml",
    "title": "Multilingual search across more than 100 languages",
    "summary": "An API combines keyword and semantic search so users can find records even when a query and the source use different languages.",
    "stack": [
      "LaBSE",
      "BM25",
      "FAISS",
      "FastAPI"
    ],
    "problem": "A keyword search can miss a result when the query uses a synonym or a different language. Semantic search can overlook exact terms such as a product identifier.",
    "method": "I encoded records with LaBSE and indexed them in FAISS. BM25 scores keyword matches alongside the vector results. The API lets users adjust the relative weight of the two scores.",
    "outcome": "Users can upload a CSV and compare search modes on their own data. The first request can take a few minutes while the multilingual model loads.",
    "repo": "CortexSearch",
    "demo": "https://junaidariie.github.io/CortexSearch/",
    "art": 0
  },
  {
    "id": "customer-segmentation",
    "name": "Customer Segmentation",
    "group": "ml",
    "title": "Grouping shoppers by purchase behavior",
    "summary": "A K-Means API divides shoppers into four groups and returns a description and recommendation for each segment.",
    "stack": [
      "K-Means",
      "StandardScaler",
      "FastAPI",
      "Docker"
    ],
    "problem": "Raw cluster numbers give a marketing team little information about how their customers shop.",
    "method": "I standardized customer attributes before fitting K-Means so large numerical ranges would not dominate the distances. The API applies the same scaler to new records before assigning a cluster.",
    "outcome": "Each response includes a segment name, a description and a recommendation. It distinguishes patterns such as frequent browsing with low recent spending from high-value online purchases.",
    "repo": "customer-segmentation",
    "demo": "https://junaidariie.github.io/customer-segmentation/",
    "art": 1
  },
  {
    "id": "goemotions",
    "name": "GoEmotions",
    "group": "ml",
    "title": "Detecting multiple emotions in a single message",
    "summary": "A BiLSTM scores 28 emotion labels in text and ranks the strongest matches.",
    "stack": [
      "PyTorch",
      "BiLSTM",
      "Streamlit",
      "Plotly"
    ],
    "problem": "One message can express both gratitude and surprise. A single-label classifier would force a choice between the two.",
    "method": "I trained a bidirectional LSTM on Google Research’s GoEmotions data. Multi-hot targets and binary cross-entropy let each label receive an independent score.",
    "outcome": "Validation micro F1 was 0.4708 and macro F1 was 0.3786. The Streamlit interface ranks the predictions and visualizes probabilities so users can compare several plausible emotions.",
    "repo": "GoEmotions",
    "demo": "https://goemotions-nw3wxduxmxib7xxtcbm6te.streamlit.app/",
    "art": 2
  },
  {
    "id": "gpt2",
    "name": "GPT-2 with LoRA",
    "group": "genai",
    "title": "Adapting GPT-2 to English quotations",
    "summary": "I trained a LoRA adapter on English quotes and used it to generate continuations from short prompts.",
    "stack": [
      "GPT-2",
      "PEFT",
      "LoRA",
      "Transformers"
    ],
    "problem": "I wanted to adapt GPT-2 to a small collection of quotations without retraining every model weight.",
    "method": "I split the English Quotes dataset into training and validation sets, reserving 10% for validation. I configured five training epochs with a LoRA adapter and saved the adapter and tokenizer.",
    "outcome": "The notebook reloads the adapter on top of GPT-2 and samples completions from several prompts. The examples show how the model continues a phrase. They do not establish that a completion is an authentic quote.",
    "repo": "Finetuned-GPT2",
    "art": 3
  },
  {
    "id": "next-word",
    "name": "Next Word Predictor",
    "group": "ml",
    "title": "Predicting the next word with an LSTM",
    "summary": "An LSTM trained on Medium articles predicts the next word and feeds it back into the sequence.",
    "stack": [
      "PyTorch",
      "LSTM",
      "Embeddings",
      "Adam"
    ],
    "problem": "The goal was to turn an incomplete sentence into a sequence of next-word predictions.",
    "method": "I tokenized the articles, built a vocabulary and padded the sequences. An embedding layer feeds an LSTM, followed by a linear layer that scores the vocabulary. I trained the model for 100 epochs using cross-entropy loss.",
    "outcome": "The notebook appends each predicted word to the prompt before the next step. A checkpoint stores the weights, vocabulary and settings together.",
    "repo": "LSTM_Next_word_Predictor",
    "art": 4
  },
  {
    "id": "colorization",
    "name": "Image Colorization",
    "group": "vision",
    "title": "Adding color to grayscale portraits",
    "summary": "A convolutional autoencoder learns to reconstruct RGB portraits from grayscale inputs.",
    "stack": [
      "PyTorch",
      "Autoencoder",
      "CelebA",
      "Streamlit"
    ],
    "problem": "A grayscale image preserves brightness but leaves many possible colors for each pixel. The task is to generate a plausible color version.",
    "method": "I trained on CelebA portraits. Five convolutional blocks encode a 128 × 128 grayscale image. A decoder with transposed convolutions reconstructs the three RGB channels.",
    "outcome": "The application takes an uploaded grayscale image and returns a colorized version. Training used mean squared error against the original RGB images.",
    "repo": "Colorized-Autoencoder",
    "demo": "https://colorized-autoencoder-wpathkvbyapehdff6kpz2k.streamlit.app/",
    "demoLabel": "Open app",
    "art": 5
  },
  {
    "id": "essay-model",
    "name": "Llama 3 · Essays",
    "group": "genai",
    "title": "Fine-tuning Llama 3 on Paul Graham’s essays",
    "summary": "I adapted an 8B instruction model to explore how training on one author’s essays affects generated responses.",
    "stack": [
      "Llama 3 8B",
      "Transformers",
      "Chat templates"
    ],
    "problem": "I wanted to explore how a model’s responses to questions about startups and writing change after exposure to a focused essay collection.",
    "method": "I normalized and tokenized Paul Graham’s essays, preserved paragraph boundaries and arranged examples in a user and assistant chat format for Llama 3 8B Instruct.",
    "outcome": "The repository shows how to load the fine-tuned model and generate a response. Generated answers are model outputs and should not be attributed to the author.",
    "repo": "Meta_fine_tuned_paul_graham",
    "art": 6
  },
  {
    "id": "visual-qa",
    "name": "Visual Q&A",
    "group": "vision",
    "title": "Answering questions about an uploaded image",
    "summary": "A vision-language transformer reads an image and a natural-language question together to predict an answer.",
    "stack": [
      "ViLT",
      "Transformers",
      "Streamlit"
    ],
    "problem": "An image label alone cannot answer a specific question about a scene, such as the color of an object.",
    "method": "I built a Streamlit interface around a pretrained ViLT model. Its processor encodes the image and question together, then the model scores candidate answers.",
    "outcome": "The app accepts a JPEG or PNG and displays the highest-scoring answer. The model selects from its answer vocabulary, which limits its ability to describe unfamiliar details.",
    "repo": "Visual-question-Answering-Tool",
    "demo": "https://visual-question-answering-tool-fgf38kh3m3l8n5yea4oq9l.streamlit.app/",
    "demoLabel": "Open app",
    "art": 7
  },
  {
    "id": "twittobert",
    "name": "TwittoBERT",
    "group": "ml",
    "title": "Classifying sentiment in short social posts",
    "summary": "I fine-tuned DistilBERT on 16,000 tweets to classify positive, neutral and negative sentiment.",
    "stack": [
      "DistilBERT",
      "PyTorch",
      "Transformers"
    ],
    "problem": "Short posts can express a strong sentiment in just a few words, mixed with links, hashtags and user mentions.",
    "method": "I cleaned the labeled tweets, tokenized them and fine-tuned DistilBERT for three-way classification. The repository separates training, evaluation and prediction.",
    "outcome": "The model reached 90% validation accuracy. The prediction script accepts a single post and returns the predicted sentiment.",
    "repo": "TwittoBERT",
    "demo": "https://huggingface.co/spaces/junaid17/new_thing",
    "demoLabel": "Open Space",
    "art": 8
  },
  {
    "id": "llama-chat",
    "name": "Llama 3.2 Chat",
    "group": "genai",
    "title": "Instruction tuning with 4-bit Llama 3.2",
    "summary": "I used Unsloth and conversational training examples to adapt Llama 3.2 for multi-turn dialogue.",
    "stack": [
      "Llama 3.2",
      "Unsloth",
      "TRL",
      "FineTome-100k"
    ],
    "problem": "Training a conversational model requires consistent formatting for user and assistant turns, as well as enough memory to fit model weights.",
    "method": "I standardized ShareGPT-style conversations from FineTome-100k and applied the model’s chat template. I loaded Llama 3.2 in 4-bit precision to reduce memory use.",
    "outcome": "The notebook reloads the saved model and tokenizer and accepts prompts in an interactive inference loop.",
    "repo": "finetuned-LLaMA-3.2B",
    "art": 9
  }
]

const projects = [...featured, ...additional]
const topIds = new Set(featured.map(project => project.id))
const $ = s => document.querySelector(s)
const $$ = s => Array.from(document.querySelectorAll(s))
const icon = id => '<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const github = '<svg aria-hidden="true" viewBox="0 0 24 24">'+socials[0][2]+'</svg>'
const codeURL = p => 'https://github.com/junaidariie/'+p.repo
const actions = p => {
  const label=p.demoLabel||'Live demo'
  const demo=p.demo ? `<a href="${p.demo}" aria-label="${p.name} ${label}">${icon('play')}${label}</a>` : ''
  return `${demo}<a href="${codeURL(p)}" aria-label="${p.name} source code on GitHub">${github}Code</a>`
}
const poster = (p,tag='h3')=>{
  const extra=Number.isInteger(p.art)
  const position=extra ? ` style="--x:${p.art%2*100}%;--y:${Math.floor(p.art/2)*25}%"` : ''
  return `<div class="poster ${p.id}${extra?' extra':''}"${position}><span class="visual"></span><${tag}>${p.name}</${tag}></div>`
}

$$('.socials').forEach(row=>{
  row.innerHTML = socials.map(([name,url,mark])=>`<a aria-label="${name}" title="${name}" href="${url}"><svg aria-hidden="true" viewBox="0 0 24 24">${mark}</svg><span>${name}</span></a>`).join('')
})
$('#gallery').innerHTML = projects.map(p=>`
  <article class="project" data-group="${p.group}" ${topIds.has(p.id)?'data-top':'hidden'}>
    <a href="#${p.id}" class="openStudy" aria-label="Read ${p.name} case study" aria-haspopup="dialog">
      ${poster(p)}
      <p>${p.summary}</p>
    </a>
    <div class="projectLinks">
      <a class="studyLink" aria-haspopup="dialog" href="#${p.id}" aria-label="${p.name} case study">Case study</a>
      ${actions(p)}
    </div>
  </article>`).join('')
const filters = $$('.filters button')
for(const button of filters){
  button.onclick=()=>{
    filters.forEach(item=>item.setAttribute('aria-pressed',item===button))
    const selected=button.dataset.filter
    for(const card of $$('.project'))card.hidden=selected==='top' ? !card.hasAttribute('data-top') : selected!==card.dataset.group
    const n=$$('.project:not([hidden])').length
    $('#matches').textContent=n+' project'+(n===1?'':'s')+' shown'
  }
}

$('#toolkit').innerHTML=skills.map(([title,list],i)=>`
  <details ${i===0?'open':''}>
    <summary>${title}</summary>
    <div class="tags">${list.split(',').map(item=>'<span>'+item+'</span>').join('')}</div>
  </details>`).join('')

const modal=$('dialog')
const findProject = () => projects.find(p=>p.id===location.hash.slice(1))
let trigger=null
function route(){
  const p=findProject()
  if(!p){
    if(modal.open) modal.close()
    return
  }
  $('#study').innerHTML=`${poster(p,'strong')}
   <div class="bodyText">
    <h2 id="projectTitle">${p.title}</h2>
    <div class="projectLinks">${actions(p)}</div>
    <p>${p.problem}</p>
    <h3>How I built it</h3><p>${p.method}</p>
    <h3>${['finai','damagelens','riskguard'].includes(p.id)?'Evaluation':p.demo?'How it works in the app':'Running the model'}</h3><p>${p.outcome}</p>
    <div class="tags">${p.stack.map(item=>'<span>'+item+'</span>').join('')}</div>
   </div>`
  if(!modal.open)modal.showModal()
  modal.scrollTop=0
}
function dismiss(){
  if(history.state?.portfolioProject) history.back()
  else{
    history.replaceState(null,'','#projects')
    modal.close()
    $('#projects').scrollIntoView()
  }
}
for (const link of $$('a[aria-haspopup="dialog"],.subAction')){
  link.addEventListener('click',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return
    e.preventDefault()
    trigger=link
    history.pushState({portfolioProject:true},'',link.hash)
    route()
  })
}
modal.oncancel=e=>{e.preventDefault();dismiss()}
modal.onclose=()=>{trigger?.focus({preventScroll:true})}
modal.onclick=e=>{
  if(e.target!==modal)return
  const b=modal.getBoundingClientRect()
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dismiss()
}
$('#close').onclick=dismiss
window.addEventListener('hashchange',route)
route()

const menu=$('#menu')
const header=$('header')
function setMenu(state){
  menu.setAttribute('aria-expanded',state)
  menu.setAttribute('aria-label',state?'Close navigation':'Open navigation')
  header.classList.toggle('expanded',state)
}
menu.onclick=()=>setMenu(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('expanded')){setMenu(false);menu.focus()}})
header.onfocusout=e=>{if(!header.contains(e.relatedTarget))setMenu(false)}
const navLinks=$$('nav a,.contactLink')
function onScroll(){
  header.classList.toggle('scrolled',scrollY>20)
  const active=navLinks.filter(link=>$(link.hash).getBoundingClientRect().top<innerHeight*.36).at(-1)
  for(const link of navLinks){
    if(link===active)link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  }
}
window.addEventListener('scroll',onScroll,{passive:true})
onScroll()
const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})
function timeNow(){$('#clock').textContent=fmt.format(new Date())+' IST'}
timeNow()
setInterval(timeNow,15000)
let reset
$('#copy').onclick=async()=>{
  const address=$('.email a').textContent
  try{
    await navigator.clipboard.writeText(address)
    $('#copied').textContent='Copied'
  }catch{
    const range=document.createRange()
    range.selectNodeContents($('.email a'))
    const selection=window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    $('#copied').textContent='Email selected'
  }
  clearTimeout(reset)
  reset=setTimeout(()=>$('#copied').textContent='',2300)
}
