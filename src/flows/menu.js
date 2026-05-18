const { MESSAGES: M } = require('../config/messages');
const { getSession, updateSession } = require('../db/sessions');
const { handlePsico } = require('./psicologica');
const { handleLegal } = require('./legal');
const { handleBio, handleStandup, handleEmpEco, handleServicios, handleEmpresarial, handleDonativos, handleRRHH } = require('./otrosFlujos');

// Primer step de cada flujo al seleccionar del menú
const MENU_MAP = {
  '1': { flow: 'psico',       step: 'psico_nombre',      msg: M.psico.pedirNombre },
  '2': { flow: 'legal',       step: 'legal_nombre',      msg: M.legal.pedirNombre },
  '3': { flow: 'bio',         step: 'bio_nombre',        msg: M.bio.pedirNombre },
  '4': { flow: 'standup',     step: 'standup_grupo',     msg: M.standup.intro },
  '5': { flow: 'empeco',      step: 'empeco_programa',   msg: M.empEco.inicio },
  '6': { flow: 'servicios',   step: 'servicios_nombre',  msg: M.servicios.inicio },
  '7': { flow: 'empresarial', step: 'empresarial_empresa', msg: M.empresarial.inicio },
  '8': { flow: 'donativos',   step: 'donativos_tipo',    msg: M.donativos.inicio },
  '9': { flow: 'rrhh',        step: 'rrhh_opcion',       msg: M.rrhh.inicio },
};

async function dispatchFlow(session, userMessage) {
  switch (session.flow) {
    case 'psico':        return handlePsico(session, userMessage);
    case 'legal':        return handleLegal(session, userMessage);
    case 'bio':          return handleBio(session, userMessage);
    case 'standup':      return handleStandup(session, userMessage);
    case 'empeco':       return handleEmpEco(session, userMessage);
    case 'servicios':    return handleServicios(session, userMessage);
    case 'empresarial':  return handleEmpresarial(session, userMessage);
    case 'donativos':    return handleDonativos(session, userMessage);
    case 'rrhh':         return handleRRHH(session, userMessage);
    default:             return M.bienvenida;
  }
}

async function processMessage(userId, userMessage) {
  const session = getSession(userId);
  const trimmed = userMessage.trim();

  if (!session.flow || session.step === 'menu') {
    const option = MENU_MAP[trimmed];
    if (option) {
      updateSession(userId, { flow: option.flow, step: option.step, data: {} });
      return option.msg;
    }
    return M.bienvenida;
  }

  return dispatchFlow(session, trimmed);
}

module.exports = { processMessage };
