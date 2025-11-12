 
        let Box = document.querySelector("#box");
        let yes = document.querySelector(".Yes");


        document.addEventListener("mousedown", (e) => {
            console.log(e.clientX + ' PX');
            console.log(e.clientY + ' PX');
            console.log(e);

        })
        yes.addEventListener('mouseenter', (e) => {
            const maxX = Box.offsetWidth - 100;
            const maxY = Box.offsetHeight - 100;
            const randomX = Math.floor(Math.random() * maxX);
            const randomY = Math.floor(Math.random() * maxY);

            yes.style.left = randomX + "px";
            yes.style.top = randomY + "px"



        })
  