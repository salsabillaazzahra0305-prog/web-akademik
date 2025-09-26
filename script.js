// Toggle sidebar on mobile
const sidebar = document.querySelector('.sidebar');
const toggleBtn = document.createElement('button');
toggleBtn.textContent = '☰';
toggleBtn.style.position = 'fixed';
toggleBtn.style.top = '20px';
toggleBtn.style.right = '20px';
toggleBtn.style.zIndex = '1001';
toggleBtn.style.background = 'rgba(255, 255, 255, 0.1)';
toggleBtn.style.border = 'none';
toggleBtn.style.padding = '10px';
toggleBtn.style.borderRadius = '10px';
toggleBtn.style.color = 'white';
toggleBtn.style.cursor = 'pointer';
toggleBtn.style.display = 'none';

document.body.appendChild(toggleBtn);

toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
});

// Show toggle button on mobile
function checkScreenSize() {
    if (window.innerWidth <= 768) {
        toggleBtn.style.display = 'block';
    } else {
        toggleBtn.style.display = 'none';
        sidebar.classList.remove('open');
    }
}

window.addEventListener('resize', checkScreenSize);
checkScreenSize();

// Dropdown toggle on click
const dropdown = document.querySelector('.dropdown > a');
const dropdownContent = document.querySelector('.dropdown-content');

dropdown.addEventListener('click', (e) => {
    e.preventDefault();
    dropdownContent.style.display = dropdownContent.style.display === 'block' ? 'none' : 'block';
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target) && !dropdownContent.contains(e.target)) {
        dropdownContent.style.display = 'none';
    }
});

if (document.getElementById('kelas-form')) {
    // Kelas management
    const kelasForm = document.getElementById('kelas-form');
    const namaKelasInput = document.getElementById('nama-kelas');
    const tingkatInput = document.getElementById('tingkat');
    const jurusanInput = document.getElementById('jurusan');
    const kelasTbody = document.getElementById('kelas-tbody');
    const saveBtn = document.getElementById('save-btn');
    const cancelBtn = document.getElementById('cancel-btn');

    let kelasData = [];
    let editIndex = -1;

    function renderTable() {
        kelasTbody.innerHTML = '';
        kelasData.forEach((kelas, index) => {
            const tr = document.createElement('tr');

            const tdNama = document.createElement('td');
            tdNama.textContent = kelas.nama;
            tr.appendChild(tdNama);

            const tdTingkat = document.createElement('td');
            tdTingkat.textContent = kelas.tingkat;
            tr.appendChild(tdTingkat);

            const tdJurusan = document.createElement('td');
            tdJurusan.textContent = kelas.jurusan;
            tr.appendChild(tdJurusan);

            const tdAksi = document.createElement('td');

            const editBtn = document.createElement('button');
            editBtn.textContent = 'Edit';
            editBtn.className = 'btn btn-edit';
            editBtn.addEventListener('click', () => {
                editIndex = index;
                namaKelasInput.value = kelas.nama;
                tingkatInput.value = kelas.tingkat;
                jurusanInput.value = kelas.jurusan;
                saveBtn.textContent = 'Update';
            });
            tdAksi.appendChild(editBtn);

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Hapus';
            deleteBtn.className = 'btn btn-delete';
            deleteBtn.addEventListener('click', () => {
                kelasData.splice(index, 1);
                if (editIndex === index) {
                    resetForm();
                }
                renderTable();
            });
            tdAksi.appendChild(deleteBtn);

            tr.appendChild(tdAksi);

            kelasTbody.appendChild(tr);
        });
    }

    function resetForm() {
        kelasForm.reset();
        editIndex = -1;
        saveBtn.textContent = 'Simpan';
    }

    kelasForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nama = namaKelasInput.value.trim();
        const tingkat = tingkatInput.value;
        const jurusan = jurusanInput.value.trim();

        if (!nama || !tingkat || !jurusan) {
            alert('Semua field harus diisi!');
            return;
        }

        if (editIndex === -1) {
            // Add new kelas
            kelasData.push({ nama, tingkat, jurusan });
        } else {
            // Update existing kelas
            kelasData[editIndex] = { nama, tingkat, jurusan };
        }

        resetForm();
        renderTable();
    });

    cancelBtn.addEventListener('click', () => {
        resetForm();
    });

    // Initialize with existing table data if any
    function initDataFromTable() {
        const rows = kelasTbody.querySelectorAll('tr');
        rows.forEach(row => {
            const cells = row.querySelectorAll('td');
            if (cells.length >= 3) {
                kelasData.push({
                    nama: cells[0].textContent,
                    tingkat: cells[1].textContent,
                    jurusan: cells[2].textContent
                });
            }
        });
        renderTable();
    }

    initDataFromTable();
}

if (document.getElementById('siswa-form')) {
    // Siswa management
    const siswaForm = document.getElementById('siswa-form');
    const nomorUrutInput = document.getElementById('nomor-urut');
    const namaSiswaInput = document.getElementById('nama-siswa');
    const jenisKelaminInput = document.getElementById('jenis-kelamin');
    const siswaTbody = document.getElementById('siswa-tbody');
    const saveSiswaBtn = document.getElementById('save-siswa-btn');
    const cancelSiswaBtn = document.getElementById('cancel-siswa-btn');

    let siswaData = [];
    let editSiswaIndex = -1;

    function renderSiswaTable() {
        siswaTbody.innerHTML = '';
        siswaData.forEach((siswa, index) => {
            const tr = document.createElement('tr');

            const tdNomor = document.createElement('td');
            tdNomor.textContent = siswa.nomor;
            tr.appendChild(tdNomor);

            const tdNama = document.createElement('td');
            tdNama.textContent = siswa.nama;
            tr.appendChild(tdNama);

            const tdJenis = document.createElement('td');
            tdJenis.textContent = siswa.jenis;
            tr.appendChild(tdJenis);

            const tdAksi = document.createElement('td');

            const editBtn = document.createElement('button');
            editBtn.textContent = 'Edit';
            editBtn.className = 'btn btn-edit';
            editBtn.addEventListener('click', () => {
                editSiswaIndex = index;
                nomorUrutInput.value = siswa.nomor;
                namaSiswaInput.value = siswa.nama;
                jenisKelaminInput.value = siswa.jenis;
                saveSiswaBtn.textContent = 'Update';
            });
            tdAksi.appendChild(editBtn);

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Hapus';
            deleteBtn.className = 'btn btn-delete';
            deleteBtn.addEventListener('click', () => {
                siswaData.splice(index, 1);
                if (editSiswaIndex === index) {
                    resetSiswaForm();
                }
                renderSiswaTable();
            });
            tdAksi.appendChild(deleteBtn);

            tr.appendChild(tdAksi);

            siswaTbody.appendChild(tr);
        });
    }

    function resetSiswaForm() {
        siswaForm.reset();
        editSiswaIndex = -1;
        saveSiswaBtn.textContent = 'Simpan';
    }

    siswaForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nomor = parseInt(nomorUrutInput.value);
        const nama = namaSiswaInput.value.trim();
        const jenis = jenisKelaminInput.value;

        if (!nomor || !nama || !jenis) {
            alert('Semua field harus diisi!');
            return;
        }

        if (editSiswaIndex === -1) {
            // Add new siswa
            siswaData.push({ nomor, nama, jenis });
        } else {
            // Update existing siswa
            siswaData[editSiswaIndex] = { nomor, nama, jenis };
        }

        resetSiswaForm();
        renderSiswaTable();
    });

    cancelSiswaBtn.addEventListener('click', () => {
        resetSiswaForm();
    });

    // Initialize with existing table data
    function initSiswaDataFromTable() {
        const rows = siswaTbody.querySelectorAll('tr');
        rows.forEach(row => {
            const cells = row.querySelectorAll('td');
            if (cells.length >= 3) {
                siswaData.push({
                    nomor: parseInt(cells[0].textContent),
                    nama: cells[1].textContent,
                    jenis: cells[2].textContent
                });
            }
        });
        renderSiswaTable();
    }

    initSiswaDataFromTable();
}

// Jurusan management
if (document.getElementById('jurusan-form')) {
    const jurusanForm = document.getElementById('jurusan-form');
    const namaJurusanInput = document.getElementById('nama-jurusan');
    const kodeJurusanInput = document.getElementById('kode-jurusan');
    const deskripsiInput = document.getElementById('deskripsi');
    const jurusanTbody = document.getElementById('jurusan-tbody');
    const saveJurusanBtn = document.getElementById('save-jurusan-btn');
    const cancelJurusanBtn = document.getElementById('cancel-jurusan-btn');

    let jurusanData = [];
    let editJurusanIndex = -1;

    function renderJurusanTable() {
        jurusanTbody.innerHTML = '';
        jurusanData.forEach((jurusan, index) => {
            const tr = document.createElement('tr');

            const tdNama = document.createElement('td');
            tdNama.textContent = jurusan.nama;
            tr.appendChild(tdNama);

            const tdKode = document.createElement('td');
            tdKode.textContent = jurusan.kode;
            tr.appendChild(tdKode);

            const tdDeskripsi = document.createElement('td');
            tdDeskripsi.textContent = jurusan.deskripsi;
            tr.appendChild(tdDeskripsi);

            const tdAksi = document.createElement('td');

            const editBtn = document.createElement('button');
            editBtn.textContent = 'Edit';
            editBtn.className = 'btn btn-edit';
            editBtn.addEventListener('click', () => {
                editJurusanIndex = index;
                namaJurusanInput.value = jurusan.nama;
                kodeJurusanInput.value = jurusan.kode;
                deskripsiInput.value = jurusan.deskripsi;
                saveJurusanBtn.textContent = 'Update';
            });
            tdAksi.appendChild(editBtn);

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Hapus';
            deleteBtn.className = 'btn btn-delete';
            deleteBtn.addEventListener('click', () => {
                jurusanData.splice(index, 1);
                if (editJurusanIndex === index) {
                    resetJurusanForm();
                }
                renderJurusanTable();
            });
            tdAksi.appendChild(deleteBtn);

            tr.appendChild(tdAksi);

            jurusanTbody.appendChild(tr);
        });
    }

    function resetJurusanForm() {
        jurusanForm.reset();
        editJurusanIndex = -1;
        saveJurusanBtn.textContent = 'Simpan';
    }

    jurusanForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nama = namaJurusanInput.value.trim();
        const kode = kodeJurusanInput.value.trim();
        const deskripsi = deskripsiInput.value.trim();

        if (!nama || !kode || !deskripsi) {
            alert('Semua field harus diisi!');
            return;
        }

        if (editJurusanIndex === -1) {
            // Add new jurusan
            jurusanData.push({ nama, kode, deskripsi });
        } else {
            // Update existing jurusan
            jurusanData[editJurusanIndex] = { nama, kode, deskripsi };
        }

        resetJurusanForm();
        renderJurusanTable();
    });

    cancelJurusanBtn.addEventListener('click', () => {
        resetJurusanForm();
    });

    // Initialize with existing table data
    function initJurusanDataFromTable() {
        const rows = jurusanTbody.querySelectorAll('tr');
        rows.forEach(row => {
            const cells = row.querySelectorAll('td');
            if (cells.length >= 3) {
                jurusanData.push({
                    nama: cells[0].textContent,
                    kode: cells[1].textContent,
                    deskripsi: cells[2].textContent
                });
            }
        });
        renderJurusanTable();
    }

    initJurusanDataFromTable();
}
