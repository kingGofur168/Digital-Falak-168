function hiMasehi(data) {
  let tahun = data.tahun || 2027,
    tm = tahun - 1,
    a = tm %400, b = tm %100, c = tm %4, d = Math.floor(tm) / 400 * 7,
    e = Math.floor(a) /100 *5,
    f = Math.floor(b) /4 *5,
    g = c +2, hn = (d+e+f+g) %7;
    
}
