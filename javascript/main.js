function calcularDosis() {
      let peso = parseFloat(document.getElementById("peso").value);
      let medicamento = document.getElementById("medicamento").value;
      let dosis;

      switch (medicamento) {
        case "ibuprofeno":
          dosis = peso / 4;
           document.getElementById("resultado").innerText = "Dosis de Ibuprofeno: " + dosis + " mg";
          break;

        case "paracetamol":
          dosis = peso * /* valor mg/kg */;
          document.getElementById("resultado").innerText = "Dosis de Paracetamol: " + dosis + " mg";
          break;

        case "azitromicina":
          dosis = peso * /* valor mg/kg */;
          document.getElementById("resultado").innerText = "Dosis de Azitromicina: " + dosis + " mg";
          break;

        case "amoxicilina":
          dosis = peso * /* valor mg/kg */;
          document.getElementById("resultado").innerText = "Dosis de Amoxicilina: " + dosis + " mg";
          break;

        case "amoxicilina+clavulanico":
          dosis = peso * /* valor mg/kg */;
          document.getElementById("resultado").innerText = "Dosis de Amoxicilina + Ácido Clavulánico: " + dosis + " mg";
          break;

        case "claritromicina":
          dosis = peso * /* valor mg/kg */;
          document.getElementById("resultado").innerText = "Dosis de Claritromicina: " + dosis + " mg";
          break;

        case "novalgina":
          dosis = peso * /* valor mg/kg */;
          document.getElementById("resultado").innerText = "Dosis de Novalgina: " + dosis + " mg";
          break;

        default:
          document.getElementById("resultado").innerText = "Medicamento no reconocido.";
      }
    }