import requests
import re
url = "https://www.tumblr.com/search/%23wordslopoftheyear/recent?src=recent_search"
response = requests.get(url)

# Check if the request succeeded (200 = OK)
if response.status_code == 200:
    html_content = str(response.text.replace("\n","🦐").encode("utf-8")).replace("\\xf0\\x9f\\xa6\\x90","\n")
    # print(html_content)
    for i in re.findall('<div class="k31gt"><p>(.*?)</p></div>',str(html_content)):
        if "logarijams" not in i:
            i = i.replace("&quot;",'"').replace("&#x27;","'")
            print(i)
            print("\n")
    # file = open("txt.html","w")
    # file.write(str(html_content))
    # file.close()

else:
    print(f"Failed to retrieve page: {response.status_code}")
