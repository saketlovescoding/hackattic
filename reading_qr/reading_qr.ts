import axios from "axios";
import {createCanvas, loadImage} from "canvas";
import jsQr from "jsqr";

async function getData(){
    const access_token="82137434b8a99cee"
    const response = await fetch("https://hackattic.com/challenges/reading_qr/problem?access_token=82137434b8a99cee", {
        method: "GET"
    });    
    const data = await response.json();
    console.log(data.image_url)

    getQrCode(data.image_url);
}

async function getQrCode(image_url:string) {
    const response = await axios.get(image_url,{
        responseType: "arraybuffer"
    });

    const imageBuffer = response.data

    // Load into the canvas
    const image = await loadImage(imageBuffer)
    const canvas = createCanvas(image.width, image.height);
    const ctx = canvas.getContext("2d");

    ctx.drawImage(image, 0, 0)

    const imageData = ctx.getImageData(0, 0, image.width, image.height);

    // Decode Qr
    const qrCode = jsQr(imageData.data, image.width, image.height)

    console.log(qrCode?.data)

    postData(qrCode?.data)
}

async function postData(qrCode: string | undefined) {
    const submitUrl = "https://hackattic.com/challenges/reading_qr/solve?access_token=82137434b8a99cee"
    const response = await axios.post(submitUrl, {
        code: qrCode
    })
    console.log(response.data)
}

getData();