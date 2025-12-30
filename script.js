for(let i=0;i<60;i++){
    let el = document.createElement("div");
    el.className = "fall";

    // ❤️ daha fazla, ❄ daha az
    el.innerHTML = Math.random() > 0.35 ? "❤️" : "❄";

    el.style.left = Math.random()*100 + "vw";
    el.style.animationDuration = (Math.random()*6 + 8) + "s"; // YAVAŞ
    el.style.animationDelay = Math.random()*8 + "s";
    el.style.fontSize = (Math.random()*12 + 10) + "px";

    // derinlik hissi
    el.style.filter = Math.random() > 0.5 ? "blur(0px)" : "blur(1px)";

    document.body.appendChild(el);
}
