// Vector set drawn in a 1,000 x 820 viewport. The seed fixes the shoreline and window lights.
function randoms(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}
const seq = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('')
const tag = (d, c, other = '') => `<path d="${d}" fill="${c}" ${other}/>`
const line = (d, c, w = 2) =>
  tag(d, 'none', `stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`)
const rect = (x, y, w, h, c, r = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const put = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})">${c}</g>`
const ref = (what, x, y, k = 1) => `<use href="#${what}" transform="translate(${x} ${y}) scale(${k})"/>`
const grad = (id, v, h = false) =>
  `<linearGradient id="${id}" x2="${h ? '100%' : '0%'}" y2="${h ? '0%' : '100%'}">${v.map((q, i) => `<stop offset="${q[1] ?? i / (v.length - 1)}" stop-color="${q[0]}" stop-opacity="${q[2] ?? 1}"/>`).join('')}</linearGradient>`
const paper = '#ffda9c',
  gold = '#ffb365',
  dark = '#071d32',
  deep = '#0c2a43',
  navy = '#143952',
  wood = '#753f35',
  bright = '#ffe7af'
function defs() {
  return `<defs>
 ${grad('sky', [['#071532'], ['#123862', 0.37], ['#426a88', 0.66], ['#ee9c80', 0.92], ['#ffbd83']])}
 ${grad('sea', [['#80a3af'], ['#3a768c', 0.12], ['#15465f', 0.4], ['#10364f', 0.69], ['#071d32']])}
 ${grad('glass', [['#f88f48'], ['#fff3bd', 0.56], ['#ff9f43']])}
 ${grad('plaster', [['#f7d59b'], ['#ffe1ac', 0.19], ['#b8af96', 0.49], ['#647688', 0.54], ['#253e5a']], true)}
 ${grad('red', [['#ff9154'], ['#da5533', 0.35], ['#672f37', 0.6], ['#402a40']], true)}
 ${grad(
   'light',
   [
     ['#ffc670', 0, 0],
     ['#ffe59b', 0.67, 0.14],
     ['#fff5b4', 1, 0.58],
   ],
   true,
 )}
 <radialGradient id="shine"><stop stop-color="#ffce73" stop-opacity=".9"/><stop offset=".25" stop-color="#ffbc52" stop-opacity=".52"/><stop offset="1" stop-color="#ffa34d" stop-opacity="0"/></radialGradient>
 <radialGradient id="halo"><stop stop-color="#ffe4b1" stop-opacity=".5"/><stop offset="1" stop-color="#f3cb91" stop-opacity="0"/></radialGradient>
 <g id="fir">${tag('M0 0L-2-23L-26-18L-12-39L-23-33L-7-61L-17-55L-6-77L-12-73L0-110L12-70L6-74L18-55L8-60L22-33L11-39L28-17L3-23L2 0Z', dark)}${tag('M0-108L1-47L17-33L2-39L8-22L21-22L3-48L8-51Z', '#214359')}</g>
 <g id="window">${rect(0, 0, 16, 24, dark)}${rect(2, 2, 12, 20, 'url(#glass)')}${line('M8 1V23M1 11H15', '#774739', 1.8)}${rect(-2, 23, 20, 2, '#8e6a55')}${dot(8, 10, 26, 'url(#shine)')}</g>
 <g id="bird">${line('M-13-4Q-6-6 0 2Q4-6 13-6', dark, 2.7)}</g>
 <g id="star">${tag('M0-9Q1-1 6 0Q1 1 0 9Q-1 1-6 0Q-1-1 0-9', bright)}</g>
 <g id="gabled">${tag('M-25 0V-39L0-58L24-39V0Z', '#614551')}${rect(24, -39, 23, 39, '#34415a')}${tag('M-32-37L-1-64L31-37H53L26-64H-2L-32-37ZM-32-37L-1-64L31-37L23-37L-1-58L-25-37Z', deep)}${line('M-29-37L-1-63L28-37H50', '#a35a44', 3)}${ref('window', -17, -28, 0.67)}${ref('window', 3, -28, 0.67)}${ref('window', 30, -24, 0.43)}</g>
 <g id="lamp">${line('M0 0V-62L7-68H17L21-61', dark, 4)}${dot(21, -54, 32, 'url(#shine)')}${rect(16, -60, 10, 15, gold, 2)}${rect(18, -58, 6, 10, '#fff5b3')}${tag('M12-59L21-67L30-59ZM15-46H27L21-43Z', dark)}</g>
 </defs>`
}
function skies(r) {
  const clouds = seq(21, (i) => {
    const w = 50 + r() * 330,
      x = -150 + r() * 1100,
      y = 80 + r() * 330
    return put(
      x,
      y,
      w / 220,
      tag(
        'M0 6Q42 4 63-2Q83-14 101-9Q123-27 165-10Q176-15 195-7L235 4L133 3L150 7L53 5Z',
        y < 260 ? '#7799bf22' : '#ffc69d30',
      ),
    )
  })
  const stars = seq(200, (i) => {
    const x = r() * 1000,
      y = r() * 300
    return i % 17
      ? dot(x, y, r() * 1.4 + 0.25, i % 2 ? '#fff4c8ad' : '#d6ebf4a6')
      : ref('star', x, y, 0.43 + 0.5 * r())
  })
  const hills = seq(3, (i) => {
    let h = 376 + i * 25
    const path = seq(
      30,
      (j) =>
        `L${j * 37} ${h + Math.sin(0.6 * j + i) * 23 - 45 * r() + Math.min(85, j * 9, (27 - j) * 11) * 0.54}`,
    )
    return tag('M0 500' + path + 'V500Z', ['#68516b', '#444866', '#28455f'][i])
  })
  const town = seq(56, (i) => {
    const x = i * 19,
      w = r() * 26 + 7,
      h = 7 + r() * 30,
      y = 443 - h
    return (
      rect(x, y, w, h, '#273d56') +
      tag(`M${x - 3} ${y}l${w / 2 + 3} -9l${w / 2 + 2} 9Z`, '#243b51') +
      rect(x + 6, y + 4, 3, 4, r() > 0.36 ? gold : navy)
    )
  })
  return (
    rect(0, 0, 1000, 460, 'url(#sky)') +
    stars +
    dot(419, 174, 230, 'url(#halo)') +
    dot(419, 174, 84, '#ffecb9') +
    dot(419, 174, 77, '#ffe3a0') +
    seq(43, () => {
      const a = r() * Math.PI * 2,
        b = r() * 69
      return dot(419 + Math.cos(a) * b, 174 + Math.sin(a) * b, r() * 6, '#de926b1c')
    }) +
    clouds +
    line('M320 198H402M384 205H483M410 212H514', '#ffdeaf99', 3) +
    put(533, 271, 1, ref('bird', 0, 0, 1) + ref('bird', 31, -24, 0.62) + ref('bird', 69, -11, 0.8)) +
    ref('bird', 301, 249, 0.73) +
    ref('bird', 330, 263, 0.61) +
    hills +
    town +
    tag('M0 440Q260 426 446 445Q745 419 1000 439V466H0Z', '#1d3e56')
  )
}
function water(r) {
  let str = rect(0, 447, 1000, 373, 'url(#sea)')
  str += seq(460, (i) => {
    const x = r() * 1000,
      y = 447 + r() * 373,
      w = (r() * 47 + 1) * (1 + (y - 447) * 0.004)
    return line(
      `M${x} ${y}q${w * 0.58} ${r() * 7 - 3.5} ${w} 0`,
      ['#0e314c65', '#97bec947', '#2558745e', '#6d93a644'][i % 4],
      r() * 2.9 + 0.5,
    )
  })
  str +=
    '<g class="shine">' +
    seq(195, (i) => {
      const x = [423, 190, 783][i % 3],
        f = r(),
        y = 449 + f * (i % 3 === 0 ? 335 : 237)
      return put(
        x + (r() - 0.5) * (63 + f * 206),
        y,
        1,
        rect(
          -14,
          0,
          (2 + r() * 26) * (1 + f * 1.22),
          1 + 3 * r(),
          ['#ffda8fb8', '#ffc0777a', '#ffc77d94'][i % 3],
          2,
        ),
      )
    }) +
    '</g>'
  return str
}
function tower() {
  let stone = tag(
    'M645 422L672 378L724 349L747 326L803 304L839 339L906 337L932 281L1000 239V509L862 478L797 476L704 455L601 459Z',
    navy,
  )
  stone += tag(
    'M618 452L681 417L708 373L772 378L755 436L806 405L863 363L928 325L1000 272V514L867 475L823 493L718 470Z',
    deep,
  )
  stone += tag('M741 472L793 401L844 416L882 365L933 384L962 314L1000 303V542L852 510L819 479Z', dark)
  stone += tag(
    'M643 438L677 394L685 386L673 425L731 389L695 432L680 439L736 430L725 444ZM811 480L857 440L833 482L863 472L850 495Z',
    '#3b6072',
  )
  const body =
    tag('M-50 207L-24 0H24L50 207Z', 'url(#plaster)') +
    tag('M-28 34L29 34L34 79H-34ZM-39 119L39 119L44 163H-44Z', 'url(#red)') +
    tag('M-55 210V197H54V210Z', deep) +
    line('M-26 17H26M-33 77H33M-44 162H44', '#572f39', 2) +
    seq(3, (k) => ref('window', -15, 21 + k * 58, 0.64)) +
    rect(-29, -58, 58, 57, deep) +
    rect(-24, -51, 48, 44, 'url(#glass)') +
    tag('M-43-54L0-84L43-54Z', deep) +
    tag('M-44-54L0-84L-19-54Z', '#ba5638') +
    line('M0-105V-82M-35-53H35M-9-51V-6M9-51V-6', dark, 4) +
    dot(0, -106, 5, gold) +
    rect(-42, -6, 84, 10, deep) +
    tag('M-33 4L-20 19H20L33 4Z', dark) +
    line('M-40-7V-24H40V-7M-30-6V-24M30-6V-24M-12-6V-24M12-6V-24', dark, 2) +
    dot(0, -30, 64, 'url(#shine)') +
    dot(-2, -28, 10, '#fffbc2')
  return (
    ref('fir', 983, 342, 1.62) +
    ref('fir', 918, 350, 1) +
    ref('fir', 884, 359, 0.71) +
    tag('M780 139L33 244L0 357L783 152Z', 'url(#light)', 'id="beam"') +
    put(787, 174, 1, body) +
    ref('gabled', 724, 383, 0.85) +
    ref('gabled', 858, 381, 1.12) +
    stone +
    line('M593 460L667 465L711 459M746 481L809 487M821 508H901', '#92c1c7', 3) +
    ref('fir', 963, 422, 0.82) +
    ref('fir', 993, 398, 1.5)
  )
}

function workshop() {
  const bell = put(
    190,
    403,
    0.88,
    dot(0, 3, 72, 'url(#shine)') +
      dot(0, 3, 40, '#0c293f') +
      dot(0, 3, 36, '#a65c38') +
      dot(0, 3, 34, '#1b3744') +
      tag('M-23 17Q-14 7-15-5C-16-29 16-29 15-5Q15 7 23 17Z', 'url(#glass)') +
      line('M-23 17H23M-18 9H18', paper, 4) +
      dot(0, 22, 4, paper) +
      dot(0, -23, 3, gold),
  )
  return (
    seq(5, (i) => ref('fir', 12 + i * 33, 432, 0.7 + Math.abs(i - 3) * 0.33)) +
    ref('gabled', 264, 477, 1.6) +
    ref('gabled', 328, 476, 1.04) +
    tag('M0 447L55 413L203 426L334 466L372 505L298 535L311 577L223 622L0 644Z', deep) +
    tag('M95 541V388L190 308L275 390V550Z', '#9b5141') +
    tag('M168 535V363L190 310L275 390V550Z', '#783f3b') +
    rect(272, 387, 19, 154, '#432f38') +
    rect(113, 312, 25, 69, wood) +
    rect(109, 309, 33, 11, deep) +
    tag('M20 408L97 323L191 301L95 402Z', '#27516a') +
    tag('M76 409L190 297L308 404L275 400L190 328L99 409Z', dark) +
    line('M78 404L190 300L301 400M83 398L36 404', '#e4905b', 5) +
    line('M100 416L190 335L275 417M99 451H276M263 419V534M110 419V535', '#432f36', 5) +
    seq(6, (i) => line(`M106 ${464 + 12 * i}H270`, '#c47b4a', 1)) +
    bell +
    ref('window', 117, 466, 1.83) +
    ref('window', 231, 466, 1.83) +
    rect(158, 456, 60, 86, deep) +
    rect(164, 462, 48, 74, '#4a3732') +
    ref('window', 177, 465, 1.3) +
    dot(206, 511, 3, paper) +
    tag('M0 424L29 387L117 414V558L0 632Z', '#223b4a') +
    ref('window', 28, 426, 1.5) +
    ref('window', 69, 446, 1.7) +
    tag('M0 548L182 526L339 544L270 568L133 568L0 633Z', '#543d3e') +
    line('M22 548L168 531H317M6 566L160 544H302', '#b56b44', 4) +
    ref('lamp', 273, 538, 0.94) +
    rect(281, 547, 12, 52, deep) +
    rect(305, 545, 12, 53, deep)
  )
}
function boat() {
  const cabin =
    rect(-58, -96, 115, 58, '#d87948', 3) +
    rect(-58, -92, 115, 44, deep) +
    seq(5, (i) => ref('window', -53 + i * 22, -88, 1.13)) +
    rect(-71, -102, 140, 10, dark, 2) +
    rect(-69, -106, 136, 5, '#b25034') +
    rect(-40, -141, 23, 38, deep) +
    rect(-40, -133, 23, 8, '#bb4e33') +
    rect(-43, -146, 29, 8, dark) +
    line('M19-104V-192M-111-49L19-182L124-52M91-54V-87', deep, 3) +
    tag('M19-190Q40-199 66-182L51-178L62-167Q44-183 19-173Z', '#c95333') +
    dot(19, -193, 18, 'url(#shine)') +
    dot(19, -193, 3, bright)
  const hull =
    tag('M-137-58Q5-49 129-67L108-23L88-6Q-15 5-110-11Z', dark) +
    tag('M-122-29Q-2-21 116-39L101-18Q0-1-108-16Z', '#aa4833') +
    line('M-134-57Q-7-47 129-66M-124-37Q-2-32 118-48', '#f4b067', 4) +
    line('M-107-58V-77L-62-75M63-81H111V-67M75-81V-61M-89-76V-56', deep, 3) +
    seq(6, (i) => dot(-69 + i * 26, -45 - i * 0.72, 4, paper)) +
    dot(-95, -35, 12, dark) +
    dot(-95, -35, 7, '#325265') +
    dot(90, -47, 11, dark) +
    dot(90, -47, 6, '#315064') +
    line('M-130-9Q-23-1 132-14M-70 0H106', '#94c4c4', 3) +
    dot(120, -73, 44, 'url(#shine)') +
    rect(116, -81, 8, 15, bright)
  return put(536, 652, 0.96, `<g class="bob">${cabin}${hull}</g>`)
}
function pier() {
  const post = (x, y, k) =>
    put(
      x,
      y,
      k,
      rect(-9, -48, 18, 119, dark, 3) +
        rect(-10, -46, 20, 5, '#c68a52') +
        rect(-10, -31, 20, 7, '#966038') +
        line('M-10-26H9M-10-33H10', '#eca861', 2),
    )
  return (
    tag('M0 655L329 629L547 820H0Z', dark) +
    tag('M0 659L326 631L504 798L0 801Z', '#664238') +
    seq(12, (i) => {
      const x = (12 * i * i) / 14 + 3 * i
      return line(`M0 ${663 + x}L${323 + x * 1.15} ${633 + x}`, i % 2 ? '#ab633c' : '#382e32', 3)
    }) +
    line('M49 815L226 648M360 809L304 644', '#2e2c34', 4) +
    post(311, 644, 0.8) +
    post(386, 722, 1.21) +
    post(496, 830, 1.8) +
    line('M307 617Q317 708 381 686Q388 813 502 786', dark, 6) +
    ref('lamp', 110, 698, 1.72) +
    post(71, 732, 2.3) +
    tag(
      'M0 739Q77 671 123 769L210 820H0ZM790 820L840 785L871 718L889 752L928 714L986 661L1000 666V820Z',
      dark,
    ) +
    ref('fir', 991, 799, 1.89) +
    ref('fir', 935, 817, 1.22) +
    ref('fir', 874, 840, 0.95)
  )
}
export function harbor() {
  const r = randoms(471)
  return `<svg id="land" viewBox="0 0 1000 820" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
 ${defs()}${skies(r)}${water(r)}
 <g id="quay">${ref('gabled', 482, 455, 0.92)}${ref('gabled', 424, 455, 0.6)}${ref('gabled', 551, 461, 0.71)}${line('M376 459H604', '#f9ce84', 3)}</g>
 ${tower()}${workshop()}${boat()}${pier()}
 <g id="mist">${seq(6, (i) => put(236 + i * 62, 480 + 24 * i, 1, tag('M-93 6Q74-27 268 1Q183 8-93 6', '#9fc3c631')))}</g>
 <g id="regatta">${[
   [-161, -69, 0.29],
   [265, 19, 0.34],
   [390, -74, 0.31],
   [380, 217, 0.37],
 ]
   .map(([x, y, k]) => put(520 + x, 579 + y, k, put(-536, -652, 1, boat())))
   .join('')}</g>
 <g id="dawn">${rect(0, 0, 1000, 820, '#ff924532') + dot(427, 351, 316, 'url(#halo)')}</g>
 ${seq(38, (i) => dot(r() * 1000, 500 + r() * 315, r() * 1.55 + 0.45, '#ffdd9380'))}
 </svg>`
}
