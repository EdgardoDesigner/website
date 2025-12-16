// Panggil Lucide untuk merender ikon statis pada saat halaman dimuat
        window.onload = function() {
            if (typeof lucide !== 'undefined' && lucide.createIcons) {
                lucide.createIcons();
            }
        };

        // --- Fungsi untuk menampilkan notifikasi kustom ---
        function showCustomAlert(message, type = 'info') {
            const alertElement = document.getElementById('customAlert');
            alertElement.innerHTML = ''; // Kosongkan konten sebelumnya
            
            let iconName = '';
            let iconColorClass = '';
            
            // Set warna latar belakang dan ikon Lucide
            if (type === 'success' || type === 'liked') {
                iconName = 'heart';
                iconColorClass = 'bg-red-custom';
            } else if (type === 'removed') {
                iconName = 'undo'; // Ikon undo untuk "dihapus"
                iconColorClass = 'bg-blue-custom';
            } else {
                // Default: info
                iconName = 'info';
                iconColorClass = 'bg-blue-custom';
            }

            // Set kelas warna
            alertElement.classList.add(iconColorClass);
            if (iconColorClass === 'bg-red-custom') {
                alertElement.classList.remove('bg-blue-custom');
            } else {
                alertElement.classList.remove('bg-red-custom');
            }

            // Isi dengan ikon Lucide (style inline untuk warna putih) dan pesan
            alertElement.innerHTML = `<i data-lucide="${iconName}" style="width: 1em; height: 1em; stroke: white; fill: none;"></i> ${message}`;
            
            // Panggil Lucide untuk merender ikon yang baru dimasukkan secara dinamis
            if (typeof lucide !== 'undefined' && lucide.createIcons) {
                lucide.createIcons();
            }

            // Tampilkan alert
            alertElement.style.opacity = '1';
            alertElement.style.transform = 'translateY(0)';

            // Sembunyikan alert setelah 3 detik
            setTimeout(() => {
                alertElement.style.opacity = '0';
                alertElement.style.transform = 'translateY(100%)';
            }, 3000);
        }

        // --- Fungsi untuk menangani klik tombol like ---
        function toggleLike(button) {
            // Kita harus menargetkan SVG yang dihasilkan oleh Lucide
            const svgIcon = button.querySelector('svg'); 
            
            // Jika ikon belum dirender, panggil createIcons()
            if (!svgIcon) {
                lucide.createIcons();
                // Dapatkan SVG setelah rendering
                setTimeout(() => toggleLike(button), 50); 
                return;
            }

            let isLiked = svgIcon.classList.contains('ikon-hati-liked');

            if (isLiked) {
                // Hapus like.ikon-hati-sebelum  .ikon-hati-bewarna 
                svgIcon.classList.remove('ikon-hati-bewarna');
                svgIcon.classList.add('ikon-hati-sebelum ');
                // Tampilkan notifikasi
                showCustomAlert('Dihapus dari Favorit!', 'removed');
            } else {
                // Tambahkan like
                svgIcon.classList.remove('ikon-hati-sebelum');
                svgIcon.classList.add('ikon-hati-bewarna');
                // Tampilkan notifikasi
                showCustomAlert('Ditambahkan ke Favorit!', 'liked');
            }
        }
