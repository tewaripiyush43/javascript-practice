(function () {
  var hour = document.querySelector(".hour");
  var min = document.querySelector(".minute");
  var sec = document.querySelector(".sec");

  var startBtn = document.querySelector(".start");
  var stopBtn = document.querySelector(".stop");
  var resetBtn = document.querySelector(".reset");
  //   console.log(startBtn);
  var countdownTimer = null;

  startBtn.addEventListener("click", function () {
    const { hours, minutes, seconds } = parseValues();

    if (hours === 0 && minutes === 0 && seconds === 0) {
      return;
    }

    function startCountdown() {
      stopBtn.style.display = "initial";
      startBtn.style.display = "none";

      clearInterval(countdownTimer);
      initialize();
      countdownTimer = setInterval(() => {
        timer();
      }, 1000);
    }

    startCountdown();
  });

  function parseValues() {
    let seconds = parseInt(sec.value, 10) || 0;
    let minutes = parseInt(min.value, 10) || 0;
    let hours = parseInt(hour.value, 10) || 0;

    return { seconds, minutes, hours };
  }

  function initialize() {
    let { seconds, minutes, hours } = parseValues();

    let excessMinutes = Math.floor(seconds / 60);
    seconds = seconds % 60;

    let totalMinutes = minutes + excessMinutes;
    let excessHours = Math.floor(totalMinutes / 60);
    minutes = totalMinutes % 60;

    hours = hours + excessHours;

    sec.value = format(seconds);
    min.value = format(minutes);
    hour.value = format(hours);
  }

  function timer() {
    let { seconds, minutes, hours } = parseValues();

    if (seconds > 0) {
      sec.value = format(seconds - 1);
    } else if (minutes > 0) {
      sec.value = 59;
      min.value = format(minutes - 1);
    } else if (hours > 0) {
      sec.value = 59;
      min.value = 59;
      hour.value = format(hours - 1);
    } else {
      stopCountdown();
    }
  }

  function format(val) {
    return val.toString().padStart(2, "0");
  }

  function stopCountdown(action) {
    startBtn.style.display = "initial";
    stopBtn.style.display = "none";

    if (action == "pause") {
      startBtn.innerHTML = "Continue";
    } else {
      startBtn.innerHTML = "Start";
    }

    clearInterval(countdownTimer);
  }

  stopBtn.addEventListener("click", function () {
    stopCountdown("pause");
  });

  resetBtn.addEventListener("click", function () {
    hour.value = "";
    min.value = "";
    sec.value = "";

    stopCountdown();
  });
})();
