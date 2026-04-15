// Variabel global untuk menyimpan instansi grafik (agar bisa dihancurkan/reset)
let radarChartInst = null;
let scatterChartInst = null;
let lineChartInst = null;

document.getElementById('btn-analisis').addEventListener('click', function() {
    // 1. Ambil nilai input
    const nama = document.getElementById('nama').value;
    const pengalaman = document.getElementById('pengalaman').value;
    const python = document.getElementById('python').value;
    const ml = document.getElementById('ml').value;

    // 2. Validasi (Poin 3a)
    if (!nama || !pengalaman || !python || !ml) {
        alert("Mohon isi semua form input terlebih dahulu!");
        return;
    }

    // Parse input menjadi angka
    const expVal = parseFloat(pengalaman);
    const pythonVal = parseFloat(python);
    const mlVal = parseFloat(ml);

    // 3. Kalkulasi Gaji (Poin 3b)
    // Rumus: 8.000.000 + (Pengalaman x 2.000.000) + (Skill Python x 200.000) + (Skill ML x 300.000)
    const estimasiGaji = 8000000 + (expVal * 2000000) + (pythonVal * 200000) + (mlVal * 300000);

    // 4. Format Output Teks (Poin 3c)
    // Gunakan Intl.NumberFormat untuk format Rupiah yang rapi
    const formatRupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(estimasiGaji);
    
    const divHasil = document.getElementById('hasil-teks');
    divHasil.innerHTML = `Estimasi Gaji Saat Ini untuk <strong>${nama}</strong>: ${formatRupiah}/bulan`;
    divHasil.style.display = 'block';

    // 5. Render Grafik (Poin 4)
    renderCharts(expVal, pythonVal, mlVal, estimasiGaji);
});

function renderCharts(exp, python, ml, userSalary) {
    // Hancurkan grafik sebelumnya jika ada (Mencegah overlapping)
    if (radarChartInst) radarChartInst.destroy();
    if (scatterChartInst) scatterChartInst.destroy();
    if (lineChartInst) lineChartInst.destroy();

    // --- GRAFIK 1: Radar Chart ---
    const ctxRadar = document.getElementById('chartRadar').getContext('2d');
    radarChartInst = new Chart(ctxRadar, {
        type: 'radar',
        data: {
            labels: ['Python/R', 'Machine Learning', 'Statistika', 'SQL/Database', 'Komunikasi'],
            datasets: [
                {
                    label: 'Skill Anda',
                    data: [python, ml, 7, 6, 8], // Python & ML dari input, sisanya hardcode
                    backgroundColor: 'rgba(255, 99, 132, 0.2)',
                    borderColor: 'rgb(255, 99, 132)',
                    pointBackgroundColor: 'rgb(255, 99, 132)'
                },
                {
                    label: 'Standar Industri',
                    data: [7, 7, 7, 7, 7], // Nilai rata-rata industri
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    borderColor: 'rgb(54, 162, 235)',
                    pointBackgroundColor: 'rgb(54, 162, 235)'
                }
            ]
        },
        options: {
            maintainAspectRatio: false,
            scales: { r: { min: 0, max: 10 } }
        }
    });

    // --- GRAFIK 2: Scatter Plot ---
    // Generate dummy populasi
    const dummyData = [];
    for (let i = 0; i < 20; i++) {
        let randExp = Math.floor(Math.random() * 10);
        let randSal = 8000000 + (randExp * 1800000) + (Math.random() * 2000000);
        dummyData.push({ x: randExp, y: randSal });
    }

    const ctxScatter = document.getElementById('chartScatter').getContext('2d');
    scatterChartInst = new Chart(ctxScatter, {
        type: 'scatter',
        data: {
            datasets: [
                {
                    label: 'Populasi Data Scientist',
                    data: dummyData,
                    backgroundColor: 'rgba(54, 162, 235, 0.6)'
                },
                {
                    label: 'Posisi Anda',
                    data: [{ x: exp, y: userSalary }],
                    backgroundColor: 'rgb(255, 99, 132)',
                    pointRadius: 5, // Dibuat lebih besar agar menonjol
                    pointHoverRadius: 10
                }
            ]
        },
        options: {
            maintainAspectRatio: false,
            scales: {
                x: { title: { display: true, text: 'Pengalaman (Tahun)' } },
                y: { title: { display: true, text: 'Gaji (Rp)' } }
            }
        }
    });

    // --- GRAFIK 3: Line Chart ---
    // Proyeksi Gaji 5 Tahun (2024 - 2028)
    const labelsTahun = ['2024', '2025', '2026', '2027', '2028'];
    const dataGajiAnda = [];
    const dataRataPasar = [];
    
    let currentGaji = userSalary;
    let baseMarket = 8000000; // Asumsi gaji rata-rata pasar awal
    
    for (let i = 0; i < 5; i++) {
        dataGajiAnda.push(currentGaji);
        dataRataPasar.push(baseMarket);
        // Kenaikan Gaji: Pengguna 10%, Pasar 5%
        currentGaji = currentGaji + (currentGaji * 0.10); 
        baseMarket = baseMarket + (baseMarket * 0.05);
    }

    const ctxLine = document.getElementById('chartLine').getContext('2d');
    lineChartInst = new Chart(ctxLine, {
        type: 'line',
        data: {
            labels: labelsTahun,
            datasets: [
                {
                    label: 'Proyeksi Gaji Anda',
                    data: dataGajiAnda,
                    borderColor: 'rgb(255, 99, 132)',
                    tension: 0.1
                },
                {
                    label: 'Rata-rata Pasar',
                    data: dataRataPasar,
                    borderColor: 'rgb(54, 162, 235)',
                    borderDash: [5, 5], // Garis putus-putus
                    tension: 0.1
                }
            ]
        },
        options: {
            maintainAspectRatio: false, 
            scales: {
                y: { title: { display: true, text: 'Gaji Proyeksi (Rp)' } }
            }
        }
    });
}