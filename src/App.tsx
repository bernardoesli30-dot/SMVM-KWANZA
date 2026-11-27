import { useState } from 'react';

const money = (v: number) => new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA', maximumFractionDigits: 0 }).format(v);
const transactions = [
  { title: 'Compra de demonstração', detail: 'Comércio • Hoje, 10:42', amount: -12500 },
  { title: 'Entrada de demonstração', detail: 'Carregamento fictício • Ontem', amount: 50000 },
  { title: 'Pagamento de demonstração', detail: 'Serviços • 24 Nov', amount: -7500 },
];

export default function App() {
  const [tab, setTab] = useState('Visão geral');
  const [showBalance, setShowBalance] = useState(true);
  const [notice, setNotice] = useState('');
  const nav = ['Visão geral', 'Movimentos', 'Cartões', 'Segurança'];
  const action = (name: string) => setNotice(name + ': disponível apenas numa futura versão autorizada. Nenhuma operação financeira foi realizada.');
  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#"><span className="brand-mark">K</span><span>Kwanza<span className="brand-light">Pay</span><small>CARTEIRA DIGITAL</small></span></a>
      <div className="profile"><div className="avatar">U</div><div><strong>Utilizador Demo</strong><small>Conta de demonstração</small></div></div>
      <span className="nav-label">MENU PRINCIPAL</span>
      {nav.map((item, i) => <button key={item} className={'nav-item '+(tab===item?'active':'')} onClick={()=>setTab(item)}><span>{['⌂','↕','▣','◇'][i]}</span>{item}</button>)}
      <div className="side-bottom"><div className="help-icon">?</div><strong>Precisa de ajuda?</strong><p>O suporte será disponibilizado na fase de lançamento.</p><span className="version">KWANZAPAY • V0.1.0</span></div>
    </aside>
    <main className="main">
      <header className="topbar"><div><span className="eyebrow">CARTEIRA DIGITAL ANGOLANA</span><h1>{tab}</h1></div><div className="top-actions"><span className="demo-pill"><i/> AMBIENTE DEMO</span><div className="avatar small">U</div></div></header>
      <div className="notice"><b>ⓘ Modo de demonstração</b><span>Os valores e movimentos são fictícios. Esta plataforma não movimenta dinheiro real.</span></div>
      {notice && <div className="action-notice" role="status">{notice}<button onClick={()=>setNotice('')}>×</button></div>}
      {tab === 'Visão geral' && <>
        <section className="welcome"><div><span className="eyebrow light">BEM-VINDO À KWANZAPAY</span><h2>O seu dinheiro.<br/>Mais perto de si.</h2><p>Uma nova experiência financeira pensada para Angola.</p></div><div className="welcome-art"><div className="orb orb1"/><div className="orb orb2"/><div className="kw-card"><span>KWANZAPAY</span><b>AOA</b><div>•••• &nbsp; •••• &nbsp; •••• &nbsp; 2048</div></div></div></section>
        <section className="section-head"><div><h3>Resumo da carteira</h3><p>A sua actividade financeira num só lugar.</p></div><button className="text-button" onClick={()=>setShowBalance(!showBalance)}>{showBalance?'Ocultar saldo':'Mostrar saldo'} ◉</button></section>
        <section className="summary-grid">
          <div className="balance-card"><div className="card-top"><span>Saldo disponível <span className="demo-tag">DEMO</span></span><span>•••</span></div><div className="balance">{showBalance?money(284500):'••••••••'}</div><div className="balance-foot"><span>Carteira principal</span><span>AOA / Kz</span></div></div>
          <div className="stat-card"><span className="stat-icon green">↗</span><small>Entradas este mês</small><strong>{money(175000)}</strong><span className="muted">Dados fictícios</span></div>
          <div className="stat-card"><span className="stat-icon orange">↙</span><small>Saídas este mês</small><strong>{money(68500)}</strong><span className="muted">Dados fictícios</span></div>
        </section>
        <section className="section-head"><div><h3>Operações rápidas</h3><p>Funcionalidades em preparação.</p></div></section>
        <section className="quick-grid">{[['＋','Adicionar fundos'],['↗','Enviar dinheiro'],['▦','Pagar com QR'],['⇩','Levantar dinheiro']].map(([icon,label])=><button className="quick-action" key={label} onClick={()=>action(label)}><span>{icon}</span><b>{label}</b><small>Em preparação</small></button>)}</section>
        <section className="section-head transaction-head"><div><h3>Movimentos recentes</h3><p>Histórico ilustrativo da carteira.</p></div><button className="text-button" onClick={()=>setTab('Movimentos')}>Ver todos →</button></section>
        <section className="transactions">{transactions.map((t,i)=><div className="transaction" key={i}><div className="tx-icon">{t.amount>0?'↓':'↑'}</div><div className="tx-info"><b>{t.title}</b><small>{t.detail}</small></div><strong className={t.amount>0?'positive':'negative'}>{t.amount>0?'+':'−'}{money(Math.abs(t.amount))}</strong><span className="tx-status">DEMO</span></div>)}</section>
      </>}
      {tab === 'Movimentos' && <section className="panel"><h3>Histórico de movimentos</h3><p>Todos os registos abaixo são exemplos fictícios.</p>{transactions.map((t,i)=><div className="transaction" key={i}><div className="tx-icon">{t.amount>0?'↓':'↑'}</div><div className="tx-info"><b>{t.title}</b><small>{t.detail}</small></div><strong className={t.amount>0?'positive':'negative'}>{t.amount>0?'+':'−'}{money(Math.abs(t.amount))}</strong><span className="tx-status">DEMO</span></div>)}</section>}
      {tab === 'Cartões' && <section className="panel"><h3>Cartões digitais</h3><p>Gestão de cartões será disponibilizada somente após integração e autorização dos parceiros competentes.</p><button className="primary-button" onClick={()=>action('Cartões digitais')}>Funcionalidade em preparação</button></section>}
      {tab === 'Segurança' && <section className="panel"><h3>Segurança e privacidade</h3><p>A segurança será implementada com autenticação forte, controlo de acesso, registos de auditoria e protecção de dados.</p><ul><li>Nunca partilhe PIN ou senha bancária.</li><li>Não introduza dados reais de cartões neste protótipo.</li><li>Operações financeiras reais estão desactivadas.</li></ul></section>}
      <footer>© 2026 KwanzaPay · Angola <span>Projecto em desenvolvimento • Não é um banco licenciado</span></footer>
    </main>
  </div>;
}