// Source - https://stackoverflow.com/a/4033310
// Posted by Joan, modified by community. See post 'Timeline' for change history
// Retrieved 2026-11-26, License - CC BY-SA 4.0

function httpGet(theUrl) {
    var proxyUrl = "https://api.allorigins.win/raw?url=" + encodeURIComponent(theUrl);
    var xmlHttp = new XMLHttpRequest();
    xmlHttp.open("GET", proxyUrl, false);
    xmlHttp.send(null);
    return xmlHttp.responseText;
}

// console.log()
const regexp = new RegExp('<div class="k31gt"><p>(.*?)</p></div>', "g");
const str = httpGet("https://www.tumblr.com/search/%23wordslopoftheyear/recent?src=recent_search");

const array = [...str.match(regexp)];
console.log("goo")
array[0] = array[0].replace("&quot;",'"').replace("&#x27;","'").replace('<div class="k31gt"><p>',"").replace('</p></div>',"");


console.log(array[0]);
