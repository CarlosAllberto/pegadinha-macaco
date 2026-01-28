function sleep(ms) {
  return new Promise(function (resolve) {
    setTimeout(resolve, ms);
  });
}

(async () => {
  await sleep(5000);
  while (true) {
    document.querySelectorAll("img").forEach((e) => {
      e.src = "https://i.pinimg.com/474x/2f/c5/42/2fc5429cc937124e13e1b4ff059bc1c5.jpg";
    });
    await sleep(500);
  }
})();
