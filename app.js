let count = 0;
const btn = document.getElementById("counterBtn");
if (btn) {
  btn.addEventListener("click", () => {
      count++;
      btn.textContent = `Thắp nhang: ${count}`;
      console.log("Counter updated:", count);
  });
}
