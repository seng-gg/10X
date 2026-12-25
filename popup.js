const speedDisplay = document.getElementById("speed");
const status = document.getElementById("status");

async function setVideoSpeed(rate) {
  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });

    if (!tab || !tab.id) {
      status.textContent = "រកមិនឃើញ Tab!";
      return;
    }

    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },

      func: (speed) => {
        const videos = document.querySelectorAll("video");

        videos.forEach((video) => {
          video.playbackRate = speed;
          video.defaultPlaybackRate = speed;
        });

        return videos.length;
      },

      args: [rate],
    });

    const count = results[0].result;

    if (count === 0) {
      status.textContent = "រកមិនឃើញវីដេអូ!";
      return;
    }

    speedDisplay.textContent = rate + "X";
    status.textContent = "បានកំណត់ល្បឿនលើវីដេអូ " + count + "!";
  } catch (error) {
    status.textContent = "មិនអាចប្រើលើទំព័រនេះបានទេ!";
    console.error(error);
  }
}

document.querySelectorAll("[data-rate]").forEach((button) => {
  button.addEventListener("click", () => {
    const rate = Number(button.dataset.rate);
    setVideoSpeed(rate);
  });
});

document.getElementById("reset").addEventListener("click", () => {
  setVideoSpeed(1);
});
