

function ReadingXml(){
const fs = require("fs"); // file system.
const xml2js = require("xml2js");//importing xml lib.


fs.readFile('./XML_files/Price7290696200003-068-202509100615-001.xml', "utf-8", (err, data) => {
  if (err) return console.error(err);

 

  xml2js.parseString(data, (err, result) => {
    if (err) return console.error(err);
    
    const sales = result?.Prices?.Products?.[0]?.Product || [];
    for (const Product of sales) {
      const desc = {ItemCode : Product?.ItemCode?.[0] ,
        Itemname : Product?.ItemName?.[0] ,
        ManufactorName:Product?.ManufactureName?.[0],
        ManufactorCountry:Product?.ManufactureCountry?.[0] || "none",
        ManufactorItemDescription:Product?.ManufactorItemDescription?.[0] || "none" ,
        Unitqty:Product?.UnitQty?.[0],
        QtyInPackage:Product?.QtyInPackage?.[0],
        ItemPrice:Product?.ItemPrice?.[0]
      } // <-- array by default
      console.log(desc);
      fs.writeFileSync("promos.txt", JSON.stringify(desc, null, 2), "utf8");
      if(desc.Itemname === "פריכיות תירס עם שומשום 150 גר`"){
        console.log("Great success")
      }
    }
   
  });
});
return;
}


//This is a must because it enables to use to share functions,data,values from one file to other files.
module.exports = {ReadingXml}