// Simulador de economia de energia
document
  .getElementById("formSimulador")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    const gasto = parseFloat(document.getElementById("gasto").value);
    const area = parseFloat(document.getElementById("area").value);
    // Simulação simples: economia = gasto * 0.85, payback = (gasto*12*7)/area
    const economia = gasto * 0.85;
    const payback = Math.max(2, Math.min(7, (gasto * 12 * 7) / area / 1000));
    document.getElementById(
      "simuladorResultado"
    ).innerHTML = `<div class="alert alert-success mt-3">
          <strong>Parabéns!</strong> Você pode economizar até <span style="color:#2ecc71;font-size:1.3em;">R$ ${economia.toFixed(
            2
          )}</span> por mês.<br>
          <small>Payback estimado: <b>${payback.toFixed(1)} anos</b></small>
        </div>`;
});