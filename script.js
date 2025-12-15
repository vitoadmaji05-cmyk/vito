function hitung() {
    let harga = parseInt(document.getElementById("harga").value);
    let jumlah = parseInt(document.getElementById("jumlah").value);
    let diskon = parseInt(document.getElementById("diskon").value);
    let bayar = parseInt(document.getElementById("bayar").value);

    // VARIABEL & OPERASI
    let total = harga * jumlah;
    let potongan = 0;

    // SWITCH CASE (diskon)
    switch (diskon) {
        case 10:
            potongan = total * 0.1;
            break;
        case 20:
            potongan = total * 0.2;
            break;
        default:
            potongan = 0;
    }

    let totalBayar = total - potongan;

    // IF ELSE (cek uang bayar)
    let status;
    let kembalian = 0;
    if (bayar >= totalBayar) {
        status = "Pembayaran Berhasil";
        kembalian = bayar - totalBayar;
    } else {
        status = "Uang Tidak Cukup";
    }

    // FOR (contoh jumlah item)
    let item = [];
    for (let i = 1; i <= jumlah; i++) {
        item.push("Barang " + i);
    }

    // WHILE (nomor struk)
    let no = 1;
    let struk = [];
    while (no <= 3) {
        struk.push("STRUK-00" + no);
        no++;
    }

    // MAP (harga setelah pajak)
    let hargaArray = [total];
    let pajak = hargaArray.map(h => h + (h * 0.1));

    // OUTPUT
    document.getElementById("output").innerHTML = `
        Total: Rp ${total} <br>
        Diskon: Rp ${potongan} <br>
        Total Bayar: Rp ${totalBayar} <br>
        Status: ${status} <br>
        Kembalian: Rp ${kembalian} <br><br>
        For (Item): ${item.join(", ")} <br>
        While (Struk): ${struk.join(", ")} <br>
        Map (Pajak): Rp ${pajak}
    `;
}
