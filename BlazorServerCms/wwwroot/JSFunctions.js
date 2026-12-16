var porcentagem = 0;
var funcaoCarregarPagina2 = null;
var teste = 1;
var currentTime;
var player;


const destino = { lat: -21.3886, lon: -42.6966 }; // Exemplo: Cataguases
const raioMaximoMetros = 30000;

function distanciaEmMetros(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}



 window.redirecionar = (latitude, longitude, urlDest, raioMaximoMetros) => {
    if (!("geolocation" in navigator)) {
        return Promise.resolve("sem_gps");
    }

    return new Promise((resolve) => {
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const dist = distanciaEmMetros(
                    pos.coords.latitude,
                    pos.coords.longitude,
                    latitude,
                    longitude
                );

                const destinoUrl = new URL(urlDest, window.location.href);
                const jaRedirecionou = sessionStorage.getItem("gps_redirecionado") === "1";

                const mesmaPagina =
                    window.location.origin === destinoUrl.origin &&
                    window.location.pathname === destinoUrl.pathname &&
                    window.location.search === destinoUrl.search;

                if (dist <= raioMaximoMetros && !mesmaPagina && !jaRedirecionou) {
                    sessionStorage.setItem("gps_redirecionado", "1");
                    window.location.replace(destinoUrl.href);
                    resolve("1");
                } else {
                    console.log(`Você está a ${Math.round(dist)}m do local.`);
                    resolve("0");
                }
            },
            (err) => {
                console.warn("Erro de geolocalização:", err.message);
                resolve("erro_gps");
            }
        );
    });
};
















































function onYouTubeIframeAPIReady(id_video) {
        player = new YT.Player('player', {
        height: '360',
        width: '640',
        videoId: id_video, // Substitua pelo ID do seu vídeo
        playerVars: {
                    'autoplay': 1,
                    'controls': 1,        // Esconde os controles
                    'showinfo': 1,        // Esconde título e informações
                    'autohide': 1,
                    'modestbranding': 1, // Reduz a marca do YouTube
                    'loop': 1,           // Ativa o loop
                    'playlist': id_video, // Necessário para o loop funcionar corretamente
                    'mute': 1,           // Obrigatório para o autoplay funcionar nos navegadores
                    'enablejsapi': 1
                },
        events: {
            'onStateChange': onPlayerStateChange,
            'onReady': onPlayerReady
        }
    });
  }



  function onPlayerReady(event) {
    event.target.playVideo();

    document.addEventListener('click', function() {
        event.target.unMute();
    }, { once: true });
    
    setInterval(() => {
      currentTime = player.getCurrentTime();
      console.log("Tempo atual do vídeo:", currentTime);
    }, 1000); // Atualiza a cada segundo
  }
   

  // 3. Detecta quando o vídeo termina
  function onPlayerStateChange(event) {
    if (event.data === YT.PlayerState.ENDED) {
        
      console.log("O vídeo terminou!");
      // remove o player da tela
      const checkbox = document.getElementById('automatico');
     if (checkbox.checked)         
            removerPlayer();
    }
  }

  function removerPlayer()
  {
     var playerDiv = document.getElementById('player');
       
        if (playerDiv)         
        playerDiv.parentNode.removeChild(playerDiv);
            
  }

window.removerVideo = (a) =>
    {
        removerPlayer();
    }

    
  window.carregarVideo = (id_video) =>
  {
   // criar div player children de class render se não existir
    var renderDiv = document.querySelector('.contentP');
    if (!document.getElementById('player')) 
    {
        var playerDiv = document.createElement('div');
        playerDiv.id = 'player';
        renderDiv.appendChild(playerDiv);
    }

    onYouTubeIframeAPIReady(id_video);
  }

  window.carregarVideoComment = (id_video) =>
  {
   // criar div player children de class render se não existir
    var renderDiv = document.querySelector('.contentC');
    if (!document.getElementById('player')) 
    {
        var playerDiv = document.createElement('div');
        playerDiv.id = 'player';
        renderDiv.appendChild(playerDiv);
    }

    onYouTubeIframeAPIReady(id_video);
  }


    window.exibirTempoAtual = () => {
        alert ("Tempo atual do vídeo: " + currentTime + " segundos");
        return currentTime.toString();
    }



  // Exemplo: chama o método ao carregar a página
 // window.onload = callCSharpMethod;



 window.minhaFuncaoOnLoad = () => {
        console.log("Função JS chamada após renderização!");
    
        // Delegação de evento
        document.addEventListener('load', function (event) {
            if (event.target.classList.contains('toolip')) {
                if (teste == 1) {
                    const elementos = document.querySelectorAll('span[title]');
    
                    elementos.forEach((el, index) => {
                        el.addEventListener("touchstart", () => {
                            alert(el.getAttribute('title'));
                        });
                    });
                    teste = 2;
                }
            }
        });
        // outras ações JS aqui
    };
    
function codificarUri(uri) {
    return btoa(uri);
    // Codifica a URI em Base64
}

function decodificarUri(encodedUri)
{
    return atob(encodedUri);
    // Decodifica a URI de Base64
}

window.zerar = (m) =>
{
    porcentagem = 0;
    var prog = document.querySelector(".progressbar div");
    prog.setAttribute("style", "width: " + porcentagem + "%");
    clearInterval(funcaoCarregarPagina2);
}

window.ExecutarReload = (m) => {
    location.reload();
}

function myStopFunction() {
    clearInterval(funcaoCarregarPagina);
}

window.ConfigurarPaginacao = (m) => {
    var elements2 = document.getElementsByClassName("produto");
    var elements3 = document.getElementsByClassName("caps");
    var element2 = document.getElementById("auto");
    var element3 = document.getElementById("tamanho");
    var time = parseInt(document.getElementById("tempo").value) * 1000;
    var ss = 0;
    var porcentagem = 0;
    var funcaoCarregarPagina = null;
    const progresso = document.querySelector(".progressbar div")  


    if (parseInt(element2.value) == 1)
    {
       funcaoCarregarPagina = setInterval(function () {
            ss += 1000;
            porcentagem = parseInt((ss / time) * 100);
            progresso.setAttribute("style", "width: " + porcentagem + "%");
            if (porcentagem > 99) 
                myStopFunction();            
        }, 1000);
    }

    for (var i = 0; i < elements2.length; i++) {
        if (parseInt(element3.value) == 81) {
            elements2[i].style.width = "90px";
            elements2[i].style.minHeight = "108px";
            elements2[i].style.height = "auto";
        }
        else
            if (parseInt(element3.value) == 41) {
                elements2[i].style.width = "172px";
                elements2[i].style.minHeight = "210px";
                elements2[i].style.height = "auto";
            }
            else
                if (parseInt(element3.value) == 11) {
                    elements2[i].style.width = "344px";
                    elements2[i].style.minHeight = "430px";
                    elements2[i].style.height = "auto";
                }
    }

    if (parseInt(element3.value) == 81) {
        for (var i = 0; i < elements3.length; i++)
            elements3[i].style.fontSize = "0.8em";
    }
    else
        if (parseInt(element3.value) == 41) {
            for (var i = 0; i < elements3.length; i++)
                elements3[i].style.fontSize = "1.2em";
        }
        else
            if (parseInt(element3.value) == 11) {
                for (var i = 0; i < elements3.length; i++)
                    elements3[i].style.fontSize = "1.8em";
            }
}

function myStopFunction2() {    
    clearInterval(funcaoCarregarPagina2);
}

window.PreencherProgressBar3 = (m) =>
{
    var time = parseInt(m);
    var ss = 0;
    let progresso = document.querySelector(".progressbar3 div"); 

        let tentativas = 0;
const intervalo = setInterval(() => {
   progresso = document.querySelector(".progressbar3 div");

  if (progresso) {
      
    console.log("Elemento encontrado!");
    clearInterval(intervalo);
    while (porcentagem > 0) 
       debugger;
        funcaoCarregarPagina2 = setInterval(function () {
            if(document.getElementById("player"))
            ss = currentTime * 1000;
            else
            ss += 1000;
            porcentagem = parseInt((ss / time) * 100);
            progresso.setAttribute("style", "width: " + porcentagem + "%");
            if (porcentagem > 99)
                {                    
                    myStopFunction2();
                }
        }, 1000); 
  } else {
    tentativas++;
    console.warn("Tentativa " + tentativas + ": elemento '.progressbar div' ainda não encontrado.");
    if (tentativas > 10) {
      clearInterval(intervalo);
      console.error("Elemento não encontrado após várias tentativas.");
    }
  }
}, 300); // tenta a cada 300ms
        

           
}

window.PreencherProgressBar = (m) =>
{
    var time = parseInt(m);
    var ss = 0;
    let progresso = document.querySelector(".progressbar div"); 

        let tentativas = 0;
const intervalo = setInterval(() => {
   progresso = document.querySelector(".progressbar div");

  if (progresso) {
      
    console.log("Elemento encontrado!");
    clearInterval(intervalo);
    while (porcentagem > 0) 
       debugger;
        funcaoCarregarPagina2 = setInterval(function () {
            if(document.getElementById("player"))
            ss = currentTime * 1000;
            else
            ss += 1000;
            porcentagem = parseInt((ss / time) * 100);
            progresso.setAttribute("style", "width: " + porcentagem + "%");
            if (porcentagem > 99)
                {                    
                    myStopFunction2();
                }
        }, 1000); 
  } else {
    tentativas++;
    console.warn("Tentativa " + tentativas + ": elemento '.progressbar div' ainda não encontrado.");
    if (tentativas > 10) {
      clearInterval(intervalo);
      console.error("Elemento não encontrado após várias tentativas.");
    }
  }
}, 300); // tenta a cada 300ms
        

           
}


window.PreencherProgressBar2 = (m) =>
    {
        let progresso = document.querySelector(".progressbar2 div"); 

        if (progresso)
        {
            progresso.setAttribute("style", "width: " + m + "%");   
        } 
        
    }
    
    
    window.Clicou = (m) => {
        var elements1 = document.getElementsByClassName("info");
        var element = document.getElementById("cabecalho");
        for (var i = 0; i < elements1.length; i++) {
            elements1[i].style.display = "block";
        }
        element.style.display = "flex";
    }
    
    window.GeminiResponse = (p) => {
        
        //const prompt = p;
        
        //const result = await model.generateContent(prompt);
        //const response = await result.response;
        //const text = response.text();
        //console.log(text);
        
        return p;
        
    }
    
    
    
    window.FullScreen =(teste) => {
        var elem = document.getElementById("corpoPagina");
    if (elem.requestFullscreen) {
        elem.requestFullscreen();
    } else if (elem.mozRequestFullScreen) { /* Firefox */
        elem.mozRequestFullScreen();
    } else if (elem.webkitRequestFullscreen) { /* Chrome, Safari & Opera */
        elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) { /* IE/Edge */
        elem.msRequestFullscreen();
    }
}

window.SelecionarLivro = (id) =>
    {
        var elemento = document.getElementById("select" + id);
        var input = document.getElementById("url");
        var lista = document.getElementById("lista");
        input.value = elemento.innerText;
        lista.innerHTML = "";
    }
    
    function focusById(elementId) {
        var element = document.getElementById(elementId);    
        element.focus();    
}

window.CopiarLink = (m) => {
    let textoCopiado = document.getElementById("texto");
    textoCopiado.select();
    textoCopiado.setSelectionRange(0, 99999)
    document.execCommand("copy");
    alert("O texto é: " + textoCopiado.value);
}

window.SetarLink = (m) => {
    let texto = document.getElementById("texto");
    texto.value = m;
}

window.DarAlert = (m) => {
    alert(m);
}

window.AcessarSites = (url) => {
    window.open(url, '_blank');
}

window.sairFullScreen = (url) => {
    document.exitFullscreen();
}

window.share = (config) => {
    
    var arr = config.split("/");
    
    var endereco = window.location.href;
    var titulo = arr[0];
    var resumo = arr[1];    
    
    if (navigator.share !== undefined) {
        navigator.share({
            title: titulo,
            text: resumo,
            url: endereco,
        })
        .then(() => alert('Compartilhamento feito com sucesso!!!'))
        .catch((error) => alert('Erro ao compartilhar!!! ' + error, error));
    }
}

window.retornarSubdominio = (url) =>
{
    var endereco = window.location.href;
    // Cria um objeto URL a partir da string URL fornecida
    const urlObj = new URL(endereco);
    
    // Obtém o hostname da URL
    const hostname = urlObj.hostname;
    
    
    // Divide o hostname em partes, separadas por pontos
    const parts = hostname.split('.');
    
    // Verifica se o hostname possui mais de duas partes (subdomínio.dominio.tld)
    if (parts.length > 2) {
        // Retorna a parte do subdomínio (todas as partes exceto as duas últimas)
        return parts.slice(0, parts.length - 2).join('.');
    } else {
        // Se não houver subdomínio, retorna uma string vazia
        return null;
    }
    
    
}

window.contarHistoria = (story) =>
{    
    return prompt("Digite 'sim' se você deseja contar e dividir esta história: " + story + ".");    
}

window.IdentificarUsuario = (user) =>
{
    var user = prompt("Digite o usuario se preferir sr.(a):", user);    
    return user;    
}

window.proximoSlide = () =>
    {
        var slid = document.querySelectorAll('.carousel-item');
        var slide = Array.from(slid).findIndex(sl => sl.classList.contains('ativo'));
        
    
        var slides = document.getElementsByClassName("carousel-item");
        if (slide != slides.length - 1) {
        slides[slide].classList.remove("ativo");
        slides[slide + 1].classList.add("ativo");

    }
    else
        {
            slides[slide].classList.remove("ativo");
        slides[0].classList.add("ativo");
    }
}

window.slideAnterior = () => {
    var slid = document.querySelectorAll('.carousel-item');
    var slide = Array.from(slid).findIndex(sl => sl.classList.contains('ativo'));
    
    
    var slides = document.getElementsByClassName("carousel-item");
    if (slide != 0) {
        slides[slide].classList.remove("ativo");
        slides[slide - 1].classList.add("ativo");
    }
    else
        {
            slides[slide].classList.remove("ativo");
            slides[slides.length - 1].classList.add("ativo");
        }
    }
    
    window.retornarlargura = (url) => {
        
        return window.screen.width.toString();
    }
    
    window.trocarSlide = (slide) =>
        {
            var slid = document.querySelectorAll('.carousel-item');
            
    if (slid.length != 0)
    {
        var slideAtual = Array.from(slid).findIndex(sl => sl.classList.contains('ativo'));
        var slides = document.getElementsByClassName("carousel-item");    
        
        slides[slideAtual].classList.remove("ativo");
        slides[slide].classList.add("ativo");   
    }
}

window.retornarTextArea = (textArea) =>
    {
        return document.getElementById(textArea).value;
    }
    
    window.retornarLargura = function () 
    {
        return document.getElementById("progressbarContainer").offsetWidth.toString();
    };
    
    window.seekToVideo = (seconds) => {
        // alert("Indo para o segundo: " + seconds);
    if (player)
        {
            const segundos = parseFloat(seconds);
            player.seekTo(segundos, true); // O segundo parâmetro indica 
            // se deve iniciar a reprodução imediatamente
        }
    }
    
window.ExibirOpcoesTour = () => {
    const el = document.querySelector('.dropdown-content');
    if (!el) return; // Evita erro se a div não existir na tela

    const isHidden = window.getComputedStyle(el).display === "none";
    el.style.display = isHidden ? "block" : "none";
};

window.Ocultar = (a) => {
    const el = document.querySelector('.Criterios2');
    if (!el) return; // Evita erro se a div não existir na tela
    const isHidden = window.getComputedStyle(el).display === "none";
    el.style.display = isHidden ? "block" : "none"; 
    if(isHidden)
        return "1";
    else
        return "0";
};


    

window.helpersWebAuthn = {
    registrar: async (options) => {
        // Converte strings base64 vindas do C# para ArrayBuffer
        options.publicKey.challenge = Uint8Array.from(atob(options.publicKey.challenge), c => c.charCodeAt(0));
        options.publicKey.user.id = Uint8Array.from(atob(options.publicKey.user.id), c => c.charCodeAt(0));

        const credential = await navigator.credentials.create({
            publicKey: options.publicKey
        });

        // Retorna os dados da nova chave para o C# salvar
        return {
            id: credential.id,
            rawId: btoa(String.fromCharCode(...new Uint8Array(credential.rawId))),
            type: credential.type,
            attestationObject: btoa(String.fromCharCode(...new Uint8Array(credential.response.attestationObject))),
            clientDataJSON: btoa(String.fromCharCode(...new Uint8Array(credential.response.clientDataJSON)))
        };
    }
};