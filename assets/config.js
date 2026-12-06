// ===== Configuração do site (edite só aqui) =====
window.JC = {
  WHATS: '5546988254900',
  // URL do Apps Script da planilha de leads (passo 2 do SITE-E-CAPTURA). Enquanto estiver vazia, o formulário só mostra um aviso.
  PLANILHA_URL: 'https://script.google.com/macros/s/AKfycbyhc3Ni2Xu5mnT48RHbEUk0t2gwQ78wsbU27l7A_UwI8aGMprfvEHLxcF76DW-_YeYm/exec',
  // ID do vídeo da aula 1 no YouTube (não listado). Ex.: para youtu.be/abc123XYZ, coloque 'abc123XYZ'.
  AULA1_YOUTUBE_ID: 'GdABnMI8-OU',
  // Vídeo da aula 1 hospedado no próprio site (tem prioridade sobre o YouTube).
  AULA1_VIDEO: '', // vazio: usa o YouTube (dono, 05/12: o mp4 próprio não funcionou)
  VAT_CHECKOUT: 'https://pay.kiwify.com.br/XkyEJIU',
  LAB_PAGINA: 'lab/',
  LAB_CHECKOUT: 'https://pay.kiwify.com.br/nu1ls7i', // Social Lab - Comunidade, R$ 700/ano
  // ID do vídeo da VSL do LAB no YouTube (não listado). Vazio: a página mostra a foto no lugar do vídeo.
  LAB_VSL_YOUTUBE_ID: ''
};
// Origem do visitante: ?s=instagram|tiktok|youtube|whatsapp, guardada para as próximas páginas
(function () {
  const p = new URLSearchParams(location.search);
  const nomes = { instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube', whatsapp: 'WhatsApp' };
  let s = (p.get('s') || p.get('utm_source') || '').toLowerCase();
  if (nomes[s]) { try { sessionStorage.setItem('jc_origem', s); } catch (e) {} }
  else { try { s = sessionStorage.getItem('jc_origem') || ''; } catch (e) { s = ''; } }
  window.JC.origem = nomes[s] ? s : '';
  window.JC.origemNome = nomes[s] || '';
  window.JC.utm = (conteudo) => 'utm_source=' + (window.JC.origem || 'direto') + '&utm_medium=social&utm_campaign=bio&utm_content=' + conteudo;
  window.JC.zap = (texto) => 'https://wa.me/' + window.JC.WHATS + '?text=' + encodeURIComponent(texto + (window.JC.origemNome ? ' (vim do ' + window.JC.origemNome + ')' : ''));
})();
