



const fotos = ['https://safsaprod.blob.core.windows.net/gistudio/fsapictures/MACAPA%5CMACAPA_0740%5CMACAPA_0740_RD_POSTES-9817-32792-16.jpg?reload=true&W=-1&H=-1',
'https://safsaprod.blob.core.windows.net/gistudio/fsapictures/MACAPA%5CMACAPA_0729%5CMACAPA_0729_RD_POSTES-0613-32681-04.jpg?reload=true&W=-1&H=-1',
'https://safsaprod.blob.core.windows.net/gistudio/fsapictures/MACAPA%5CMACAPA_0752%5CMACAPA_0752_RD_POSTES-1174-33628-10.jpg?reload=true&W=-1&H=-1',
'https://safsaprod.blob.core.windows.net/gistudio/fsapictures/MACAPA%5CMACAPA_0728%5CMACAPA_0728_RD_POSTES-8300-33387-12.jpg?reload=true&W=-1&H=-1',
'https://safsaprod.blob.core.windows.net/gistudio/fsapictures/MACAPA%5CMACAPA_0747%5CMACAPA_0747_RD_POSTES-1379-35324-09.jpg?reload=true&W=-1&H=-1',
]


const images = document.getElementById("images");

for (let i=0; i < fotos.length; i++) {
    let div = document.createElement("div")
    div.setAttribute("class", "foto")

    let elem = document.createElement("img")
    elem.setAttribute("src",fotos[i])
    
    div.appendChild(elem)
    images.appendChild(div)
}