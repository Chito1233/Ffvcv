document.addEventListener("DOMContentLoaded", function () {
  const homeScreen = document.getElementById("homeScreen");
  const loadingScreen = document.getElementById("loadingScreen");
  const finalScreen = document.getElementById("finalScreen");

  const startButton = document.getElementById("startButton");
  const backButton = document.getElementById("backButton");

  const typingText = document.getElementById("typingText");

  const progressFill = document.getElementById("progressFill");
  const progressNumber = document.getElementById("progressNumber");

  const loadingTitle = document.getElementById("loadingTitle");
  const loadingDescription = document.getElementById(
    "loadingDescription"
  );

  const requiredElements = [
    homeScreen,
    loadingScreen,
    finalScreen,
    startButton,
    backButton,
    typingText,
    progressFill,
    progressNumber,
    loadingTitle,
    loadingDescription
  ];

  const missingElement = requiredElements.some(function (element) {
    return element === null;
  });

  if (missingElement) {
    console.error(
      "Algum elemento do HTML não foi encontrado. Confira se o HTML foi colado inteiro."
    );
    return;
  }

  const message = "Conectando você ao desafio oficial...";
  let letterIndex = 0;

  function typeMessage() {
    if (letterIndex >= message.length) {
      return;
    }

    typingText.textContent += message.charAt(letterIndex);
    letterIndex += 1;

    window.setTimeout(typeMessage, 45);
  }

  function showScreen(screenToShow) {
    homeScreen.classList.remove("active");
    loadingScreen.classList.remove("active");
    finalScreen.classList.remove("active");

    screenToShow.classList.add("active");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  function resetLoading() {
    progressFill.style.width = "0%";
    progressNumber.textContent = "0%";

    loadingTitle.textContent = "Preparando acesso...";
    loadingDescription.textContent =
      "Verificando o endereço do convite.";
  }

  function updateLoading(progress) {
    progressFill.style.width = progress + "%";
    progressNumber.textContent = progress + "%";

    if (progress >= 35 && progress < 70) {
      loadingTitle.textContent = "Preparando convite...";
      loadingDescription.textContent =
        "Conectando ao desafio do TikTok Lite.";
    }

    if (progress >= 70 && progress < 100) {
      loadingTitle.textContent = "Finalizando...";
      loadingDescription.textContent =
        "Seu acesso ficará disponível em instantes.";
    }

    if (progress === 100) {
      loadingTitle.textContent = "Acesso liberado!";
      loadingDescription.textContent =
        "O convite foi preparado com sucesso.";
    }
  }

  function beginLoading() {
    resetLoading();
    showScreen(loadingScreen);

    let progress = 0;

    const loadingInterval = window.setInterval(function () {
      progress += 4;

      if (progress >= 100) {
        progress = 100;
        updateLoading(progress);

        window.clearInterval(loadingInterval);

        window.setTimeout(function () {
          showScreen(finalScreen);
        }, 700);

        return;
      }

      updateLoading(progress);
    }, 100);
  }

  startButton.addEventListener("click", beginLoading);

  backButton.addEventListener("click", function () {
    showScreen(homeScreen);
  });

  typeMessage();
});