import React, { useState } from 'react';

const SCREENS = ['login','dashboard','pengguna','barang','ajukan','persetujuan','pengembalian','denda','laporan'];

function Sidebar({ items, user }) {
  return (
    <div className="sidebar">
      <div className="brand">CampusRent<small>Barang Kampus</small></div>
      <div className="nav">
        {items.map((it, i) => <div key={i} className={i === 0 ? 'active' : ''}>{it}</div>)}
      </div>
      <div className="user">{user}</div>
    </div>
  );
}

function TopBar({ left, right }) {
  return <div className="topbar"><span>{left}</span><span>{right}</span></div>;
}

function Card({ title, sub, children }) {
  return <div className="card"><h3>{title}</h3>{sub && <div className="sub">{sub}</div>}{children}</div>;
}

function Stat({ label, value, sub }) {
  return <div className="card"><div>{label}</div><div><b>{value}</b></div>{sub && <div className="muted small">{sub}</div>}</div>;
}

function Table({ head, rows }) {
  return (
    <table>
      <thead><tr>{head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
      <tbody>
        {rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}
      </tbody>
    </table>
  );
}

function Input({ placeholder }) {
  return <input className="input" placeholder={placeholder} />;
}

function Btn({ children, variant }) {
  return <button className={variant ? 'btn ' + variant : 'btn'}>{children}</button>;
}

// ---------- Login ----------
function Login() {
  return (
    <div className="frame">
      <div className="screen">
        <Sidebar items={['Admin', 'Mahasiswa', 'Petugas']} user={'Masuk ke akun CampusRent kamu.'} />
        <div className="main">
          <TopBar left="Selamat Datang" right="Masuk ke akun CampusRent kamu." />
          <div className="content" style={{ alignItems: 'center', justifyContent: 'center' }}>
            <div className="card" style={{ width: 420 }}>
              <h2>Masuk</h2>
              <div className="sub">Pilih peran dan masuk</div>
              <label>Email / NIM</label>
              <Input placeholder="2210512034@mahasiswa.ac.id" />
              <label>Kata Sandi</label>
              <Input placeholder="••••••••" />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, margin: '8px 0' }}>
                <span>Ingat saya</span><span>Lupa kata sandi?</span>
              </div>
              <Btn>Masuk</Btn>
              <div className="muted small" style={{ marginTop: 8 }}>Belum punya akun? Hubungi admin kampus.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Dashboard Admin ----------
function DashboardAdmin() {
  return (
    <div className="frame">
      <div className="screen">
        <Sidebar items={['Dashboard', 'Pengguna', 'Barang', 'Kategori', 'Peminjaman', 'Pengembalian', 'Denda', 'Laporan']} user={'Admin Kampus<br/>Administrator'} />
        <div className="main">
          <TopBar left="Dashboard Admin" right="Selamat datang, Admin Kampus" />
          <div className="content">
            <Card title="Dashboard Admin" sub="Ringkasan aktivitas peminjaman hari ini" />
            <Card title="Tindakan">
              <table>
                <tbody>
                  <tr><td>8 akun</td><td>Pengajuan Menunggu</td><td>12</td><td>Denda Belum Dibayar</td><td>Rp 1.450.000</td></tr>
                  <tr><td>Peminjaman 7 Hari Terakhir</td><td>312 total</td></tr>
                </tbody>
              </table>
            </Card>
            <Card title="Ketersediaan per Kategori">
              <table>
                <tbody>
                  <tr><td>Elektronik</td><td>45/60</td></tr>
                  <tr><td>Kamera</td><td>12/20</td></tr>
                  <tr><td>Laboratorium</td><td>30/48</td></tr>
                  <tr><td>Proyektor</td><td>8/10</td></tr>
                  <tr><td>Sen</td><td>22/30</td></tr>
                  <tr><td>Alat Olahraga</td><td>10/15</td></tr>
                </tbody>
              </table>
            </Card>
            <Card title="Peminjaman Terbaru">
              <Table head={['KODE', 'MAHASISWA', 'BARANG', 'STATUS', 'AKSI']} rows={[
                ['PMJ-018', 'AR Andi Ramadhan 2210512034', 'Kamera Sony A7 III', 'Disetujui', 'Detail'],
                ['PMJ-017', 'SN Sinta Nabila 2210512088', 'Proyktor Epson EB-X500', 'Menunggu', 'Detail'],
                ['PMJ-016', 'BP Bagas Pratama 2110511012', 'Laptop ASUS ROG i7', 'Disetujui', 'Detail'],
                ['PMJ-015', 'DM Dewi Maharani 2210512041', 'Oscilloscope Rigol DS1054Z', 'Terlambat', 'Detail'],
              ]} />
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Manajemen Pengguna ----------
function ManajemenPengguna() {
  return (
    <div className="frame">
      <div className="screen">
        <Sidebar items={['Dashboard', 'Pengguna', 'Barang', 'Kategori', 'Peminjaman', 'Pengembalian', 'Denda', 'Laporan']} user={'Admin Kampus<br/>Administrator'} />
        <div className="main">
          <TopBar left="Manajemen Pengguna" right="Kelola akun & hak akses pengguna" />
          <div className="content">
            <Card title="Manajemen Pengguna" sub="Kelola akun Admin, Mahasiswa, dan Petugas">
              <div className="navtop"><button className="active">Semua (84)</button><button>Admin (3)</button><button>Mahasiswa (74)</button><button>Petugas (7)</button></div>
              <Input placeholder="Cari pengguna..." />
              <Input placeholder="Cari nama / NIM..." />
            </Card>
            <Table head={['NO', 'NAMA', 'NIM', 'EMAIL', 'STATUS', 'TERAKHIR LOGIN', 'AKSI']} rows={[
              ['1', 'Admin Kampus', 'ADM-001', 'admin@kampus.ac.id', 'Aktif', '24 Des 08:12', 'Edit'],
              ['2', 'Andi Ramadhan', '2210512034', 'andi.r@mahasiswa.ac.id', 'Aktif', '24 Des 07:45', 'Edit'],
              ['3', 'Sinta Nabila', '2210512088', 'sinta.n@mahasiswa.ac.id', 'Aktif', '24 Des 07:58', 'Edit'],
              ['4', 'Siti Wulandari', 'PTG-014', 'siti.w@mahasiswa.ac.id', 'Aktif', '24 Des 09:31', 'Edit'],
              ['5', 'Bagas Pratama', '2110511012', 'bagas.p@mahasiswa.ac.id', 'Aktif', '23 Des 16:20', 'Edit'],
              ['6', 'Rizky Fauzan', '2110511099', 'rizky.f@mahasiswa.ac.id', 'Nonaktif', '22 Des 13:04', 'Edit'],
            ]} />
            <div className="muted small">Menampilkan 16 dari 84 pengguna &nbsp; <span>1 2 3 ... 14</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Manajemen Barang ----------
function ManajemenBarang() {
  return (
    <div className="frame">
      <div className="screen">
        <Sidebar items={['Dashboard', 'Pengguna', 'Barang', 'Kategori', 'Peminjaman', 'Pengembalian', 'Denda', 'Laporan']} user={'Admin Kampus<br/>Administrator'} />
        <div className="main">
          <TopBar left="Manajemen Barang" right="Inventaris & ketersediaan barang" />
          <div className="content">
            <Card title="Manajemen Barang" sub="Data inventaris barang, alat, dan laboratorium kampus">
              <div className="grid-stats">
                <Stat label="Total Barang" value="248" />
                <Stat label="Tersedia" value="176" sub="Siap dipinjam" />
                <Stat label="Sedang Dipinjam" value="37" sub="Menunggu pengembalian" />
                <Stat label="Perlu Perbaikan" value="9" />
              </div>
            </Card>
            <Card title="Cari barang...">
              <Input placeholder="Cari nama / kode barang..." />
              <div className="navtop"><button className="active">Semua Kategori</button><button>Semua Kondisi</button><button>Semua Status</button></div>
            </Card>
            <Table head={['KODE', 'NAMA BARANG', 'KATEGORI', 'KONDISI', 'STOK', 'STATUS', 'AKSI']} rows={[
              ['BRG-001', 'Proyektor Epson EB-X500', 'Elektronik', 'Baik', '6/8', 'Tersedia', 'Edit'],
              ['BRG-014', 'Kamera Sony A7 III', 'Kamera', 'Baik', '1/3', 'Tersedia', 'Edit'],
              ['BRG-022', 'Laptop ASUS ROG i7', 'Elektronik', 'Baik', '2/6', 'Dipinjam', 'Edit'],
              ['BRG-035', 'Oscilloscope Rigol DS1054Z', 'Laboratorium', 'Baik', '4/4', 'Dipinjam', 'Edit'],
              ['BRG-048', 'Mic Wireless Rode Go II', 'Alat Olahraga', 'Perlu Cek', '0/2', 'Dipinjam', 'Edit'],
              ['BRG-052', 'Tripod Manfroto', 'Alat Olahraga', 'Rusak', '5/6', 'Perbaikan', 'Edit'],
            ]} />
            <div className="muted small">Menampilkan 16 dari 248 barang &nbsp; <span>1 2 3 ... 42</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Ajukan Peminjaman (mahasiswa) ----------
function AjukanPeminjaman() {
  return (
    <div className="frame">
      <div className="screen">
        <Sidebar items={['Dashboard', 'Daftar Barang', 'Ajukan Peminjaman', 'Riwayat Saya', 'Denda Saya']} user={'Andi Ramadhan<br/>2210512034'} />
        <div className="main">
          <TopBar left="Ajukan Peminjaman" right="Pilih barang tersedia, lalu tentukan tanggal pinjam & kembali" />
          <div className="content">
            <Card title="Ajukan Peminjaman" sub="Pilih barang tersedia, lalu tentukan tanggal pinjam & kembali">
              <Input placeholder="Cari barang..." />
              <Input placeholder="Cari barang..." />
            </Card>
            <div className="grid-2">
              <Card title="Riwayat Pengajuan">
                <Table head={['Barang', 'Kondisi', 'Unit', 'Aksi']} rows={[
                  ['Kamera Sony A7 III', 'Kondisi Baik', '1 dari 3 unit', 'Terpilih'],
                  ['Laptop ASUS ROG i7', 'Kondisi Baik', '2 dari 6 unit', 'Pilih'],
                  ['Proyektor Epson EB-X500', 'Kondisi Baik', '6 dari 8 unit', 'Pilih'],
                  ['Oscilloscope Rigol DS1054Z', 'Kondisi Perlu Cek', '4 dari 4 unit', 'Pilih'],
                ]} />
              </Card>
              <Card title="Keranjang Peminjaman">
                <div>Kamera Sony A7 III — 1 unit — maks. 3 hari</div>
                <div>Proyektor Epson EB-X500 — 1 unit — maks. 5 hari</div>
                <div>Tanggal Pinjam: 24 Desember 2026</div>
                <div>Rencana Pengembalian: 27 Desember 2026</div>
                <div>Denda keterlambatan Rp 5.000 / hari</div>
                <div>Dihitung otomatis dari tanggal pengembalian.</div>
                <Btn>Kirim Pengajuan</Btn>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Persetujuan Peminjaman (petugas) ----------
function Persetujuan() {
  return (
    <div className="frame">
      <div className="screen">
        <Sidebar items={['Dashboard', 'Persetujuan', 'Pengembalian', 'Denda', 'Laporan']} user={'Siti Wulandari<br/>Petugas Laboratorium'} />
        <div className="main">
          <TopBar left="Persetujuan Peminjaman" right="Setujui atau tolak pengajuan mahasiswa" />
          <div className="content">
            <Card title="Persetujuan Peminjaman" sub="Setujui atau tolak pengajuan mahasiswa">
              <div className="navtop"><button className="active">Menunggu (12)</button><button>Disetujui (34)</button><button>Ditolak (3)</button><button>Selesai (128)</button></div>
              <Input placeholder="Cari pengajuan..." />
            </Card>
            <Table head={['KODE', 'MAHASISWA', 'BARANG', 'STATUS', 'AKSI']} rows={[
              ['PMJ-018', 'AR Andi Ramadhan 2210512034', 'Kamera Sony A7 III', 'Menunggu', 'Detail'],
              ['PMJ-017', 'SN Sinta Nabila 2210512088', 'Proyktor Epson', 'Menunggu', 'Detail'],
              ['PMJ-016', 'BP Bagas Pratama 2110511012', 'Laptop ASUS ROG i7', 'Disetujui', 'Detail'],
              ['PMJ-015', 'DM Dewi Maharani 2210512041', 'Oscilloscope Rigol DS1054Z', 'Ditolak', 'Detail'],
            ]} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Pengembalian Barang (petugas) ----------
function Pengembalian() {
  return (
    <div className="frame">
      <div className="screen">
        <Sidebar items={['Dashboard', 'Persetujuan', 'Pengembalian', 'Denda', 'Laporan']} user={'Siti Wulandari<br/>Petugas Laboratorium'} />
        <div className="main">
          <TopBar left="Pengembalian Barang" right="Catat pengembalian, cek kondisi barang, dan hitung denda" />
          <div className="content">
            <Card title="Pengembalian Barang" sub="Catat pengembalian, cek kondisi barang, dan hitung denda">
              <Input placeholder="Masukkan kode peminjaman" />
              <div className="card" style={{ marginTop: 8 }}>
                <div># PMJ-018</div>
                <div>AR Andi Ramadhan · 2210512034</div>
                <div>Kamera Sony A7 III · 1 unit</div>
                <div>Tanggal Pinjam: 24 Des 2026</div>
                <div>Rencana Kembali: 27 Dec 2026</div>
                <div>Kondisi Barang Saat Dikembalian: Baik</div>
                <div>Tanggal Kembali: 29 Des 2026</div>
                <div>Keterlambatan: 2 hari</div>
                <div>Rusak Ringan</div>
                <div>Denda keterlambatan: 2 hari · Rp 5.000</div>
                <Btn>Proses Pengembalian</Btn>
              </div>
            </Card>
            <Card title="Cari peminjaman...">
              <Input placeholder="Cari kode peminjaman..." />
            </Card>
            <Table head={['KODE', 'MAHASISWA', 'BARANG', 'STATUS']} rows={[
              ['PMJ-018', 'AR Andi Ramadhan 2210512034', 'Kamera Sony A7 III', 'Disetujui'],
              ['PMJ-017', 'SN Sinta Nabila 2210512088', 'Proyktor Epson EB-X500', 'Disetujui'],
              ['PMJ-016', 'BP Bagas Pratama 2110511012', 'Laptop Acer Aspire 5', 'Disetujui'],
            ]} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Manajemen Denda (petugas) ----------
function ManajemenDenda() {
  return (
    <div className="frame">
      <div className="screen">
        <Sidebar items={['Dashboard', 'Persetujuan', 'Pengembalian', 'Denda', 'Laporan']} user={'Siti Wulandari<br/>Petugas Laboratorium'} />
        <div className="main">
          <TopBar left="Manajemen Denda" right="Hitung dan pantau denda keterlambatan" />
          <div className="content">
            <Card title="Manajemen Denda" sub="Denda dihitung otomatis Rp 5.000 per hari keterlambatan">
              <div className="grid-stats">
                <Stat label="8 akun" value="" />
                <Stat label="Denda Belum Dibayar" value="Rp 1.450.000" />
                <Stat label="Terlambat &gt; 3 Hari" value="3" />
              </div>
            </Card>
            <Card title="Cari denda...">
              <Input placeholder="Cari denda..." />
            </Card>
            <Table head={['KODE', 'MAHASISWA', 'BARANG', 'KETERLAMBAHAN', 'TOTAL DENDA', 'STATUS', 'AKSI']} rows={[
              ['PMJ-005', 'DM Dewi Maharani', 'Oscilloscope Rigol DS1054Z', '2 hari', 'Rp 10.000', 'Belum Dibayar', 'Tandai Lunas'],
              ['PMJ-009', 'RF Rizky Fauzan', 'Kamera Canon EOS 90D', '5 hari', 'Rp 25.000', 'Belum Dibayar', 'Tandai Lunas'],
              ['PMJ-006', 'BP Bagas Pratama', 'Laptop Acer Aspire 5', '1 hari', 'Rp 5.000', 'Belum Dibayar', 'Tandai Lunas'],
              ['PMJ-004', 'SN Sinta Nabila', 'Proyktor Epson EB-X500', '3 hari', 'Rp 15.000', 'Belum Dibayar', ''],
              ['PMJ-002', 'AR Andi Ramadhan', 'Kamera Fujifilm X-T4', '0 hari', 'Rp 0', 'Lunas', ''],
              ['PMJ-011', 'RF Rizky Fauzan', 'Mic Wireless Rode Go II', '4 hari', 'Rp 20.000', 'Belum Dibayar', 'Tandai Lunas'],
            ]} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Laporan & Riwayat ----------
function Laporan() {
  return (
    <div className="frame">
      <div className="screen">
        <Sidebar items={['Dashboard', 'Pengguna', 'Barang', 'Kategori', 'Peminjaman', 'Pengembalian', 'Denda', 'Laporan']} user={'Admin Kampus<br/>Administrator'} />
        <div className="main">
          <TopBar left="Laporan & Riwayat" right="Rekap peminjaman barang kampus" />
          <div className="content">
            <Card title="Laporan & Riwayat" sub="Rekap transaksi, pengembalian, dan keterlambatan Riwayat Peminjaman Riwayat Pengembalian Keterlambatan">
              <div className="grid-stats">
                <Stat label="Total Peminjaman" value="312" />
                <Stat label="Tepat Waktu" value="268" sub="86%" />
                <Stat label="Terlambat" value="44" sub="14%" />
                <Stat label="Rata-rata Durasi" value="3,2 hari" />
              </div>
            </Card>
            <Card title="Ketersediaan Barang">
              <Input placeholder="Cari transaksi..." />
            </Card>
            <Table head={['KODE', 'MAHASISWA', 'BARANG', 'STATUS']} rows={[
              ['PMJ-018', 'AR Andi Ramadhan', 'Kamera Sony A7 III', 'Sedang Dipinjam'],
              ['PMJ-015', 'DM Dewi Maharani', 'Oscilloscope Rigol', 'Terlambat'],
              ['PMJ-014', 'RF Rizky Fauzan', 'Kamera Canon EOS 90D', 'Tepat Waktu'],
              ['PMJ-013', 'SN Sinta Nabila', 'Proyktor Epson EB-X500', 'Tepat Waktu'],
              ['PMJ-012', 'BP Bagas Pratama', 'Laptop ASUS ROG i7', 'Sedang Dipinjam'],
              ['PMJ-011', 'RF Rizky Fauzan', 'Mic Wireless Rode Go II', 'Terlambat'],
            ]} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- App ----------
function App() {
  const [current, setCurrent] = useState('login');
  const renderScreen = () => {
    switch (current) {
      case 'login': return <Login />;
      case 'dashboard': return <DashboardAdmin />;
      case 'pengguna': return <ManajemenPengguna />;
      case 'barang': return <ManajemenBarang />;
      case 'ajukan': return <AjukanPeminjaman />;
      case 'persetujuan': return <Persetujuan />;
      case 'pengembalian': return <Pengembalian />;
      case 'denda': return <ManajemenDenda />;
      case 'laporan': return <Laporan />;
      default: return <Login />;
    }
  };
  return (
    <div>
      <div className="navtop">
        {SCREENS.map((s) => (
          <button key={s} className={current === s ? 'active' : ''} onClick={() => setCurrent(s)}>{s}</button>
        ))}
      </div>
      {renderScreen()}
    </div>
  );
}

export default App;
