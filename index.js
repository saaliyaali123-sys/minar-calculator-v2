
let oInput = document.getElementById("input-el");
let oAnsEl = document.getElementById("ans-el");
let oInputPrice = document.getElementById("input-price")

let showTotal = 0;
function amountCalculate(price,input,ansEl) {
   let productPrice = Number(price.value)
   let value = input.value.trim();
   
     if (value.includes("/")) {
      const  array = value.split("/");
           value = Number(array[0]) / Number(array[1]);
     } else {
           value = Number(value);
     }

  let result = 0;   
  if(!Number.isNaN(value) && value > 0 && Number.isFinite(value) &&
     !Number.isNaN(productPrice) && productPrice > 0 && Number.isFinite(productPrice)){
   result = Math.round(value * productPrice);
  }
   
   const previousResult = Number(ansEl.dataset.previous || 0);
   showTotal += result - previousResult;
   ansEl.dataset.previous = result;
   ansEl.textContent = "Rs. "+result;
  }

//dhammadai
let dInput = document.getElementById("d-input-el");
let dAnsEl = document.getElementById("d-ans-el");
let dInputPrice = document.getElementById("d-input-price")

//adhirasam
let aInput = document.getElementById("a-input-el");
let aAnsEl = document.getElementById("a-ans-el");
let aInputPrice = document.getElementById("a-input-price")

//chips
let cInput = document.getElementById("c-input-el");
let cAnsEl = document.getElementById("c-ans-el");
let cInputPrice = document.getElementById("c-input-price")

let chips = document.getElementById("select-el");
let chipsPrice = document.getElementById("price-el");
let cButton = document.getElementById("c-result-btn");
let tableBody = document.getElementById("table-body");



chips.addEventListener("change",function(){
 let chipsValue = Number(chips.value);
switch (chipsValue) {
   case 1 : 
      chipsPrice.innerText = "Rs.80"
      break;
   case 2 : 
      chipsPrice.innerText = "Rs.40"
      break;
   case 3 : 
      chipsPrice.innerText = "Rs.25"
      break;
   case 4 : 
      chipsPrice.innerText = "Rs.25"
      break;
}
cInput.value = "";
cAnsEl.textContent = "Rs. 0";
cInputPrice.value = '';
})

let resultPopup = document.getElementById("result-pop-up");
let overLay = document.getElementById("over-lay");
  function priceCalculate() {
      let chipsPriceValue = chipsPrice.innerText;
      let price = Number(cInputPrice.value)
      let input = Number(cInput.value);
      
    if(chipsPrice.innerText === "Price") {
      resultPopup.style.display ="block";
      overLay.style.display = "block";
    } else if(input > 0 && price > 0) {
      let result = Math.round(input * price);
      cAnsEl.innerText = "Rs. "+result;
    }  
}
let okBtn = document.getElementById("ok-btn");
      okBtn.addEventListener("click",function(){
      resultPopup.style.display = "none";
      overLay.style.display = "none";
  })



//Panju mittai
let pInput = document.getElementById("p-input-el");
let pAnsEl = document.getElementById("p-ans-el");
let pInputPrice = document.getElementById("p-input-price");

//Kaisuthu muruku
let kInput = document.getElementById("k-input-el");
let kAnsEl = document.getElementById("k-ans-el");
let kInputPrice = document.getElementById("k-input-price");

//Ambal Chinna Muruku
let cmInput = document.getElementById("cm-input-el");
let cmAnsEl = document.getElementById("cm-ans-el");
let cmInputPrice = document.getElementById("cm-input-price");

//Ambal Periya Muruku
let pmInput = document.getElementById("pm-input-el");
let pmAnsEl = document.getElementById("pm-ans-el");
let pmInputPrice = document.getElementById("pm-input-price");

//Achu Muruku
let amInput = document.getElementById("am-input-el");
let amAnsEl = document.getElementById("am-ans-el");
let amInputPrice = document.getElementById("am-input-price");

// Clear the result when the person edits the input quantity
[[oInput, oAnsEl], [dInput, dAnsEl], [aInput, aAnsEl], [pInput, pAnsEl],[kInput, kAnsEl],
   [cmInput, cmAnsEl], [pmInput, pmAnsEl], [amInput, amAnsEl]]
  .forEach(([input, ansEl]) => {
    input.addEventListener("input", () => {
      showTotal -= Number(ansEl.dataset.previous || 0);
      ansEl.dataset.previous = 0;
      ansEl.textContent = "Rs. 0";
    });
  });

  [[oInputPrice, oAnsEl], [dInputPrice, dAnsEl], [aInputPrice, aAnsEl], [pInputPrice, pAnsEl],[kInputPrice, kAnsEl],
   [cmInputPrice, cmAnsEl], [pmInputPrice, pmAnsEl], [amInputPrice, amAnsEl]]
  .forEach(([inputPrice, ansEl]) => {
    inputPrice.addEventListener("input", () => {
      showTotal -= Number(ansEl.dataset.previous || 0);
      ansEl.dataset.previous = 0;
      ansEl.textContent = "Rs. 0";
    });
  });

// clear the result when the user edits the chips quantity
 cInput.addEventListener('input',()=> {
   cAnsEl.textContent = 'Rs. 0'
 })

 cInputPrice.addEventListener('input',()=> {
   cAnsEl.textContent = 'Rs. 0'
 })


//addbtn
let addBtn = document.getElementById("c-add-btn");
let sNumber = 1;
let chipsTotal = 0;


addBtn.addEventListener("click",function(){
   let chipsName = chips.options[chips.selectedIndex].text;
   let tableBody = document.getElementById("table-body");
   let cUnit = document.getElementById('c-select-el');
   let cUnitName = cUnit.options[cUnit.selectedIndex].text;
   
   if(Number(cAnsEl.innerText.replace("Rs. ","")) > 0){
   
   tableBody.innerHTML += `
<tr>
   <td>${sNumber}</td>
   <td>${chipsName}</td>
   <td>${cInput.value}p/${cUnitName}</td>
   <td>${cAnsEl.textContent}</td>
</tr>
` 
// chips.options[chips.selectedIndex].disabled = true;
chips.selectedIndex = 0;   
chipsPrice.textContent = "Price";

chipsTotal = Number(cAnsEl.textContent.replace("Rs. ",""))
showTotal += chipsTotal;
cInput.value = "";
cAnsEl.textContent = "Rs. 0";
cInputPrice.value = '';
sNumber++
   }

})

//total
let total;
let totalBtn = document.getElementById("total-btn")
let totalEl = document.getElementById("total-el");
const grandTotalSpan = document.getElementById('grand-total');
const munbaakiInput = document.getElementById('munbaaki-el');
let grandTotal;
let paidInput = document.getElementById('paid-el');
let balanceSpan = document.getElementById('balance-el');
let balance;
// calculate every filled product, even if RESULT was not pressed
function calculateAll(){
   amountCalculate(oInputPrice, oInput, oAnsEl);
   amountCalculate(dInputPrice, dInput, dAnsEl);
   amountCalculate(aInputPrice, aInput, aAnsEl);
   amountCalculate(pInputPrice, pInput, pAnsEl);
   amountCalculate(kInputPrice, kInput, kAnsEl);
   amountCalculate(cmInputPrice, cmInput, cmAnsEl);
   amountCalculate(pmInputPrice, pmInput, pmAnsEl);
   amountCalculate(amInputPrice, amInput, amAnsEl);
   if(chips.selectedIndex > 0) priceCalculate();
}

function updateAmounts(){
   totalEl.innerText = "Rs. " + showTotal;
   grandTotal = showTotal + Number(munbaakiInput.value);
   balance = grandTotal - Number(paidInput.value);
   grandTotalSpan.textContent = 'Rs. ' + grandTotal;
   balanceSpan.textContent = 'Rs. ' + balance;
}


totalBtn.addEventListener("click",function(){
   calculateAll();
   let cUnit = document.getElementById('c-select-el')
   let cUnitName = cUnit.options[cUnit.selectedIndex].text;
   let chipsName = chips.options[chips.selectedIndex].text;

//   total = Number(oAnsEl.innerText.replace("Rs. ","")) + Number(dAnsEl.innerText.replace("Rs. ","")) +
//          Number(aAnsEl.innerText.replace("Rs. ","")) + Number(cAnsEl.innerText.replace("Rs. ","")) +
//          Number(pAnsEl.innerText.replace("Rs. ","")) + chipsTotal;
 if(cAnsEl.textContent.replace("Rs.","") != 0){
let missedValue = Number(cAnsEl.textContent.replace("Rs.","")) ;
showTotal += missedValue;
tableBody.innerHTML += `
<tr>
   <td>${sNumber}</td>
   <td>${chipsName}</td>
   <td>${cInput.value}p/${cUnitName}</td>
   <td>${cAnsEl.textContent}</td>
</tr>
` 
sNumber ++;
cInput.value = "";
cAnsEl.textContent = "Rs. 0";
cInputPrice.value = '';
// chips.options[chips.selectedIndex].disabled = true;
chips.selectedIndex = 0;   
chipsPrice.textContent = "Price";
 }
 updateAmounts();
})

//munbaaki,grand total
munbaakiInput.addEventListener("input", updateAmounts);
paidInput.addEventListener("input", updateAmounts);
   


//bill
let dateInput = document.getElementById("date");
let billDate;
let changedDate;
let billEl = document.getElementById("pop-up");
let totalDiv = document.getElementById("total-div");
let nameInput;
let naMe;
let billName;

function getBill(){
   if (billEl.style.display === "block") return; 
   if(dateInput.value){
      let [year, month, day] = dateInput.value.split("-");
      changedDate = `${day}/${month}/${year}`;
   } else {
      changedDate = "";
   }
   calculateAll();

  let oUnit = document.getElementById('o-select-el')
  let oUnitName = oUnit.options[oUnit.selectedIndex].text;
  let dUnit = document.getElementById('d-select-el')
  let dUnitName = dUnit.options[dUnit.selectedIndex].text;
  let aUnit = document.getElementById('a-select-el')
  let aUnitName = aUnit.options[aUnit.selectedIndex].text;
  let cUnit = document.getElementById('c-select-el')
  let cUnitName = cUnit.options[cUnit.selectedIndex].text;
  let overLay = document.getElementById("over-lay");
  let tableBody = document.getElementById("table-body");
    billEl.style.display = "block";
    overLay.style.display = "block";

  let product =[
   {
      name: "ஒட்டுமாவு",
      quantity: oInput.value +' '+ oUnitName,
      price: oAnsEl.textContent
   },
   {
      name: "தம்மடை",
      quantity: dInput.value+' '+dUnitName,
      price: dAnsEl.textContent
   },
   {
      name: "அதிரசம்",
      quantity: aInput.value+' '+aUnitName,
      price: aAnsEl.textContent
   },
   {
      name: "பஞ்சு மிட்டாய்",
      quantity: pInput.value+' box',
      price: pAnsEl.textContent
   },
   {
      name: "கைசுத்து முறுக்கு",
      quantity: kInput.value+' p',
      price: kAnsEl.textContent
   },
   {
      name: "அம்பாள் சி முறுக்கு",
      quantity: cmInput.value+' p',
      price: cmAnsEl.textContent
   },
   {
      name: "அம்பாள் பெ முறுக்கு",
      quantity: pmInput.value+' p',
      price: pmAnsEl.textContent
   },
   {
      name: "அச்சு முறுக்கு",
      quantity: amInput.value+' p',
      price: amAnsEl.textContent
   }
 ]  
   
    for(let array of product){
   
    if(Number((array.price).replace('Rs.','')) > 0){
   tableBody.innerHTML += `
<tr>
   <td>${sNumber}</td>
   <td>${array.name}</td>
   <td>${array.quantity}</td>
   <td>${array.price}</td>
</tr>
` 
 sNumber++
}}

let chipsName = chips.options[chips.selectedIndex].text;
if(cAnsEl.textContent.replace("Rs.","") != 0){
let missedValue = Number(cAnsEl.textContent.replace("Rs.","")) ;
showTotal += missedValue;


tableBody.innerHTML += `
<tr>
   <td>${sNumber}</td>
   <td>${chipsName}</td>
   <td>${cInput.value}p/${cUnitName}</td>
   <td>${cAnsEl.textContent}</td>
</tr>
` 
 }

updateAmounts();

totalDiv.innerHTML += `
<p><span>Total Amount</span><span>Rs. ${showTotal}</span></p>
<p><span>முன்பாக்கி</span><span>Rs. ${Number(munbaakiInput.value)}</span></p>
<p class="bold-line"><span>Grand Total</span><span>Rs. ${grandTotal}</span></p>`;

if(Number(paidInput.value) > 0){
  totalDiv.innerHTML += `
  <p><span>Paid (வரவு)</span><span>Rs. ${Number(paidInput.value)}</span></p>
  <p class="bold-line"><span>Balance (மீதி)</span><span>Rs. ${balance}</span></p>`;
}

nameInput = document.getElementById("name");
billName = document.getElementById("name-bill");

naMe = nameInput.value;
billName.textContent += naMe;
    billDate = document.getElementById("date-bill");
    billDate.textContent += changedDate;

}

//crossmark
let crossMark = document.querySelector(".crossmark");
let billOkBtn = document.getElementById("bill-ok-btn");
let billCancelBtn = document.getElementById("bill-cancel-btn");
let closePopup = document.getElementById("close-pop-up");

crossMark.addEventListener("click",function(){
  closePopup.style.display ="block";
  overLay.style.display ="block";
  
})

billOkBtn.addEventListener("click",function(){
   closePopup.style.display ="none";
   billEl.style.display = "none";
   overLay.style.display = "none";
   tableBody.textContent = '';
   totalDiv.textContent = '';
   let finalTotal = 0;
   totalEl.innerText = "Rs. "+ finalTotal;

   showTotal = 0;
   munbaakiInput.value = "";
   paidInput.value = "";
   updateAmounts();
   oInput.value = "";
   dInput.value = "";
   aInput.value = "";
   pInput.value = "";
   kInput.value = '';
   cmInput.value = "";
   pmInput.value = "";
   amInput.value = "";
   oAnsEl.textContent = "Rs. 0";
   dAnsEl.textContent = "Rs. 0";
   aAnsEl.textContent = "Rs. 0";
   pAnsEl.textContent = "Rs. 0";
   kAnsEl.textContent = 'Rs. 0';
   cmAnsEl.textContent = "Rs. 0";
   pmAnsEl.textContent = "Rs. 0";
   amAnsEl.textContent = "Rs. 0";
   oAnsEl.dataset.previous = 0;
   dAnsEl.dataset.previous = 0;
   aAnsEl.dataset.previous = 0;
   pAnsEl.dataset.previous = 0;
   kAnsEl.dataset.previous = 0;
   cmAnsEl.dataset.previous = 0;
   pmAnsEl.dataset.previous = 0;
   amAnsEl.dataset.previous = 0;
   cInput.value = "";
   cAnsEl.textContent = "Rs. 0";
   oInputPrice.value = "";
   dInputPrice.value = "";
   aInputPrice.value = "";
   pInputPrice.value = "";
   cInputPrice.value = "";
   kInputPrice.value = "";
   cmInputPrice.value = "";
   pmInputPrice.value = "";
   amInputPrice.value = "";

   chipsTotal = 0;
   sNumber = 1;
   nameInput.value = "";
   dateInput.value = "";
   billName.textContent = "Name: "
   billDate.textContent = "Date: "
   changedDate = "";

   chips.selectedIndex = 0;
chipsPrice.textContent = "Price";
  
  })
  
  billCancelBtn.addEventListener("click",function(){
   closePopup.style.display ="none";
  })


//share bill as pdf
let shareBtn = document.getElementById("share-btn");
let downloadBtn = document.getElementById("download-btn");

// makes the bill pdf and gives it back as a file
async function makeBillPdf(){
   // copy of the bill with fixed width, so the pdf looks same on every screen
   const copy = billEl.cloneNode(true);
   copy.classList.add("pdf-copy");
   copy.querySelectorAll(".no-pdf").forEach(el => el.remove());
   copy.style.cssText = "display:block; position:static; transform:none; width:480px; max-width:480px; min-height:0; max-height:none; overflow:visible; box-shadow:none; margin:0; padding:1.2rem;";

   // html2pdf needs the copy inside the page to measure it
   const holder = document.createElement("div");
   holder.style.cssText = "position:absolute; left:-9999px; top:0;";
   holder.appendChild(copy);
   document.body.appendChild(holder);

   // file name: Minar-Bill-name-date.pdf
   let customer = nameInput.value.replace(/[\\/:*?"<>|]/g, "").trim();
   let fileName = "Minar-Bill";
   if (customer) fileName += "-" + customer;
   if (changedDate) fileName += "-" + changedDate.replaceAll("/", "-");
   fileName += ".pdf";

   try {
      await document.fonts.ready;   // wait for Tamil font
      const blob = await html2pdf().set({
         margin: 8,
         image: { type: "jpeg", quality: 0.98 },
         html2canvas: { scale: 2 },
         pagebreak: { avoid: "tr" },
         jsPDF: { unit: "mm", format: "a5", orientation: "portrait" }
      }).from(copy).outputPdf("blob");
      return new File([blob], fileName, { type: "application/pdf" });
   } finally {
      holder.remove();
   }
}

// saves the file in the phone / computer
function downloadFile(file){
   const url = URL.createObjectURL(file);
   const a = document.createElement("a");
   a.href = url;
   a.download = file.name;
   document.body.appendChild(a);
   a.click();
   a.remove();
   setTimeout(() => URL.revokeObjectURL(url), 1000);
}

downloadBtn.addEventListener("click", async function(){
   downloadBtn.textContent = "WAIT...";
   try {
      downloadFile(await makeBillPdf());
   } catch (error) {
      alert("Could not make the PDF. Please check the internet and try again.");
   }
   downloadBtn.textContent = "DOWNLOAD";
});

shareBtn.addEventListener("click", async function(){
   shareBtn.textContent = "WAIT...";
   let file;
   try {
      file = await makeBillPdf();
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
         // phone: opens the share menu, choose WhatsApp
         await navigator.share({ files: [file], title: "Minar Bill" });
      } else {
         // computer: sharing not supported, so download it and attach in WhatsApp
         downloadFile(file);
         alert("PDF downloaded. Attach it in WhatsApp.");
      }
   } catch (error) {
      if (error.name === "AbortError") {
         // he closed the share menu, nothing to do
      } else if (file) {
         // pdf is ready but sharing failed, so save it
         downloadFile(file);
         alert("PDF downloaded. Attach it in WhatsApp.");
      } else {
         alert("Something went wrong while generating the PDF. Please try again.");
      }
   }
   shareBtn.textContent = "WHATSAPP";
});



