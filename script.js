"use strict";

var WHATSAPP_NUMBER = "5521973066098";

function isValidPhone(phone) {
  var digits = String(phone || "").replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 13;
}

function buildLeadMessage(lead) {
  var lines = [
    "Olá, Matheus! Vim pelo seu site.",
    "",
    "*Nome:* " + String(lead.nome || "").trim(),
    "*WhatsApp:* " + String(lead.telefone || "").trim(),
    "*Cidade:* " + String(lead.cidade || "").trim(),
    "*Interesse:* " + lead.interesse,
    "*Objetivo:* " + lead.objetivo,
    "*Nível atual:* " + lead.nivel,
    "*Quando quer começar:* " + lead.inicio
  ];
  if (lead.mensagem && String(lead.mensagem).trim()) {
    lines.push("*Observação:* " + String(lead.mensagem).trim());
  }
  return lines.join("\n");
}

function whatsappUrl(lead) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(buildLeadMessage(lead));
}

function validateLead(lead) {
  if (!String(lead.nome || "").trim() || String(lead.nome).length > 100) {
    return "Informe seu nome.";
  }
  if (!isValidPhone(lead.telefone)) {
    return "Confira seu WhatsApp com DDD.";
  }
  if (!lead.interesse || !lead.objetivo || !lead.nivel || !lead.inicio) {
    return "Escolha uma opção em cada pergunta.";
  }
  return "";
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    WHATSAPP_NUMBER: WHATSAPP_NUMBER,
    isValidPhone: isValidPhone,
    buildLeadMessage: buildLeadMessage,
    whatsappUrl: whatsappUrl,
    validateLead: validateLead
  };
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", function () {
    var ano = document.getElementById("ano");
    if (ano) ano.textContent = String(new Date().getFullYear());

    var backdrop = document.getElementById("lead-backdrop");
    var form = document.getElementById("lead-form");
    var closeButton = document.getElementById("lead-close");
    var errorBox = document.getElementById("lead-error");
    var lastFocused = null;

    var state = { interesse: "", objetivo: "", nivel: "", inicio: "" };

    function selectChip(group, value) {
      state[group] = value;
      var chips = backdrop.querySelectorAll('[data-group="' + group + '"] .chip');
      chips.forEach(function (chip) {
        chip.setAttribute("aria-pressed", chip.textContent.trim() === value ? "true" : "false");
      });
    }

    backdrop.querySelectorAll(".chips").forEach(function (container) {
      var group = container.getAttribute("data-group");
      container.querySelectorAll(".chip").forEach(function (chip) {
        chip.addEventListener("click", function () {
          selectChip(group, chip.textContent.trim());
        });
      });
    });

    function openLead(interesse) {
      lastFocused = document.activeElement;
      selectChip("interesse", interesse || "");
      errorBox.hidden = true;
      errorBox.textContent = "";
      backdrop.hidden = false;
      document.body.classList.add("modal-open");
      var firstChip = backdrop.querySelector('[data-group="interesse"] .chip[aria-pressed="true"]')
        || backdrop.querySelector('[data-group="interesse"] .chip');
      if (firstChip) firstChip.focus();
    }

    function closeLead() {
      backdrop.hidden = true;
      document.body.classList.remove("modal-open");
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    }

    document.querySelectorAll("[data-open-lead]").forEach(function (button) {
      button.addEventListener("click", function () {
        openLead(button.getAttribute("data-interesse") || "");
      });
    });

    closeButton.addEventListener("click", closeLead);
    backdrop.addEventListener("click", function (event) {
      if (event.target === backdrop) closeLead();
    });
    document.addEventListener("keydown", function (event) {
      if (backdrop.hidden) return;
      if (event.key === "Escape") {
        closeLead();
        return;
      }
      if (event.key === "Tab") {
        var focusable = backdrop.querySelectorAll(
          'button, input, textarea, [href], [tabindex]:not([tabindex="-1"])'
        );
        var visible = Array.prototype.filter.call(focusable, function (el) {
          return !el.disabled && el.offsetParent !== null;
        });
        if (!visible.length) return;
        var first = visible[0];
        var last = visible[visible.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var lead = {
        nome: document.getElementById("lead-nome").value,
        telefone: document.getElementById("lead-telefone").value,
        cidade: document.getElementById("lead-cidade").value,
        interesse: state.interesse,
        objetivo: state.objetivo,
        nivel: state.nivel,
        inicio: state.inicio,
        mensagem: document.getElementById("lead-mensagem").value.slice(0, 400)
      };
      var error = validateLead(lead);
      if (error) {
        errorBox.textContent = error;
        errorBox.hidden = false;
        return;
      }
      errorBox.hidden = true;
      window.open(whatsappUrl(lead), "_blank", "noopener,noreferrer");
      closeLead();
    });
  });
}
