function kreditHesabla(mebleg, muddetAy, illikFaiz) {
    const illikFaizMeblegi = mebleg * (illikFaiz / 100)
    const muddetIl = muddetAy / 12
    const faizMeblegi = illikFaizMeblegi * muddetIl
    const umumiBorc = mebleg + faizMeblegi
    const ayliqOdenis = umumiBorc / muddetAy
    return ayliqOdenis.toFixed(2)
}

function kreditGoster() {
    const mebleg = parseFloat(document.getElementById('k-mebleg-range').value)
    const muddet = parseInt(document.getElementById('k-muddet').value)
    const faiz = parseFloat(document.getElementById('k-faiz').value)

    const ayliqOdenis = kreditHesabla(mebleg, muddet, faiz)

    document.getElementById('k-mebleg-label').innerHTML = mebleg + ' ₼'
    document.getElementById('k-muddet-label').innerHTML = muddet + ' ay'
    document.getElementById('k-faiz-label').innerHTML = faiz + ' %'
    document.getElementById('k-ayliq').innerHTML = ayliqOdenis
}

document.getElementById('k-mebleg-range').addEventListener('input', kreditGoster)
document.getElementById('k-muddet').addEventListener('input', kreditGoster)
document.getElementById('k-faiz').addEventListener('input', kreditGoster)
kreditGoster()

let depPeriod = 'ayliq'
let depValyuta = 'AZN'
let depMuddet = 6

function depFaizAlGoster(muddet) {
    if (depValyuta == 'AZN') {
        if (muddet == 1)  return 6
        if (muddet == 3)  return 7
        if (muddet == 6)  return 8
        if (muddet == 12) return 9
        if (muddet == 18) return 10
        if (muddet == 24) return 11
        if (muddet == 36) return 12
    }
    if (depValyuta == 'USD') {
        if (muddet == 1)  return 1.5
        if (muddet == 3)  return 2
        if (muddet == 6)  return 2.5
        if (muddet == 12) return 3
        if (muddet == 18) return 3.5
        if (muddet == 24) return 4
        if (muddet == 36) return 4.5
    }
    return 8
}

function depozitHesabla(mebleg, muddetAy, illikFaiz) {
    const ayliqFaiz = mebleg * (illikFaiz / 100) / 12
    const illikFaizMeblegi = mebleg * (illikFaiz / 100)

    let gosterilecekFaiz = 0
    if (depPeriod == 'ayliq') {
        gosterilecekFaiz = ayliqFaiz
    } else {
        gosterilecekFaiz = illikFaizMeblegi
    }

    let umumiQazanc = 0
    if (depPeriod == 'ayliq') {
        umumiQazanc = ayliqFaiz * muddetAy
    } else {
        umumiQazanc = illikFaizMeblegi * (muddetAy / 12)
    }

    return {
        gosterilecekFaiz: gosterilecekFaiz.toFixed(2),
        umumiQazanc: umumiQazanc.toFixed(2)
    }
}

function depozitGoster() {
    const mebleg = parseFloat(document.getElementById('d-mebleg').value)
    const faiz = depFaizAlGoster(depMuddet)
    const netice = depozitHesabla(mebleg, depMuddet, faiz)

    let simvol = '₼'
    if (depValyuta == 'USD') {
        simvol = '$'
    }

    document.getElementById('d-mebleg-num').innerHTML = mebleg
    document.getElementById('d-umumi').innerHTML = netice.umumiQazanc
    document.getElementById('d-ayliq').innerHTML = netice.gosterilecekFaiz
    document.getElementById('d-faiz-label').innerHTML = faiz

    if (depPeriod == 'ayliq') {
        document.getElementById('d-period-label').innerHTML = 'Hər ay ödənilən faiz'
    } else {
        document.getElementById('d-period-label').innerHTML = 'Hər il ödənilən faiz'
    }

    const simvollar = document.querySelectorAll('.dep-sym')
    for (let i = 0; i < simvollar.length; i++) {
        simvollar[i].innerHTML = simvol
    }
}

document.getElementById('d-mebleg').addEventListener('input', depozitGoster)
depozitGoster()

let avtoNov = 'elektrik'
function avtoFaizAl(nov) {
    if (nov == 'elektrik') return 12
    if (nov == 'hibrid')   return 13
    if (nov == 'diger')    return 14
    return 14
}

function avtoKreditHesabla(avtomobilQiymeti, ilkinOdenisPct, muddetAy, illikFaiz) {
    const ilkinOdenis = avtomobilQiymeti * (ilkinOdenisPct / 100)
    const kreditMeblegi = avtomobilQiymeti - ilkinOdenis

    const faizMeblegi = kreditMeblegi * (illikFaiz / 100) * (muddetAy / 12)
    const umumiBorc = kreditMeblegi + faizMeblegi
    const ayliqOdenis = umumiBorc / muddetAy

    let komissiya = kreditMeblegi * 0.005
    if (komissiya < 20) {
        komissiya = 20
    }

    const umumiOdenis = ayliqOdenis * muddetAy

    return {
        ayliqOdenis: ayliqOdenis.toFixed(2),
        kreditMeblegi: Math.round(kreditMeblegi),
        komissiya: komissiya.toFixed(2),
        umumiOdenis: umumiOdenis.toFixed(2)
    }
}

function avtoGoster() {
    const qiymet = parseFloat(document.getElementById('a-qiymet').value)
    const ilkinPct = parseInt(document.getElementById('a-asagi').value)
    const muddet = parseInt(document.getElementById('a-muddet').value)
    const faiz = avtoFaizAl(avtoNov)

    const netice = avtoKreditHesabla(qiymet, ilkinPct, muddet, faiz)

    document.getElementById('a-qiymet-label').innerHTML = qiymet + ' ₼'
    document.getElementById('a-asagi-label').innerHTML = ilkinPct + ' %'
    document.getElementById('a-muddet-label').innerHTML = muddet + ' ay'
    document.getElementById('a-ayliq').innerHTML = netice.ayliqOdenis
    document.getElementById('a-kredmebleg').innerHTML = netice.kreditMeblegi
    document.getElementById('a-faiz-label').innerHTML = faiz
    document.getElementById('a-komissiya').innerHTML = netice.komissiya
    document.getElementById('a-umumi').innerHTML = netice.umumiOdenis
}

document.getElementById('a-qiymet').addEventListener('input', avtoGoster)
document.getElementById('a-asagi').addEventListener('input', avtoGoster)
document.getElementById('a-muddet').addEventListener('input', avtoGoster)
avtoGoster()

let ipotekaFaiz = 4   
function ipotekaHesabla(mebleg, muddetIl, illikFaiz) {
    const muddetAy = muddetIl * 12
    const faizMeblegi = mebleg * (illikFaiz / 100) * muddetIl
    const umumiBorc = mebleg + faizMeblegi
    const ayliqOdenis = umumiBorc / muddetAy
    return ayliqOdenis.toFixed(2)
}

function ipotekaGoster() {
    const mebleg = parseFloat(document.getElementById('i-mebleg').value)
    const il = parseInt(document.getElementById('i-muddet').value)

    const ayliqOdenis = ipotekaHesabla(mebleg, il, ipotekaFaiz)

    document.getElementById('i-mebleg-label').innerHTML = mebleg + ' ₼'
    document.getElementById('i-muddet-label').innerHTML = il + ' il'
    document.getElementById('i-ayliq').innerHTML = ayliqOdenis
    document.getElementById('i-mebleg-res').innerHTML = mebleg
    document.getElementById('i-faiz-res').innerHTML = ipotekaFaiz
}

document.getElementById('i-mebleg').addEventListener('input', ipotekaGoster)
document.getElementById('i-muddet').addEventListener('input', ipotekaGoster)
ipotekaGoster()