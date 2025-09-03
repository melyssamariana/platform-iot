import Link from 'next/link';

const Navbar = () => (
  <nav style={{ background: '#222831', color: '#fff' }} className="px-6 py-4 flex items-center justify-between shadow">
    <Link href="/" style={{ display: 'flex', alignItems: 'center' }}>
      <img src="/logo-branca-reduzida.png" alt="Logo" style={{ height: 28 }} />
    </Link>
    <div className="flex gap-6">
      <Link href="/devices">Dispositivos</Link>
      <Link href="/device-commands">Comandos</Link>
      <Link href="/device-data">Dados</Link>
      <Link href="/alert-rules">Alertas</Link>
      <Link href="/automations">Automations</Link>
      <Link href="/events">Eventos</Link>
      <Link href="/map">Mapa</Link>
      <Link href="/users">Usuários</Link>
      <Link href="/login">Login</Link>
    </div>
  </nav>
);

export default Navbar;
