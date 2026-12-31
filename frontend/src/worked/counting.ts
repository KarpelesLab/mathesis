import { worked, t } from './types'
export default [
  worked(
    'integralbasis',
    1,
    '{FieldCharacteristicPolynomial[NumberField[{-5,0,1}]^2],FieldMinimalPolynomial[NumberField[{-5,0,1}]^2]}',
    t('Why does five appear twice?', 'Pourquoi cinq apparaît-il deux fois ?', 'なぜ 5 が二度現れる？'),
    t(
      'The square of θ is five. Multiplication by five scales both coordinate directions by five, so the characteristic polynomial of this two-dimensional action has two factors of x − 5. A single factor already vanishes at five and is its minimal polynomial. Read the output coefficients from the constant term upwards.',
      'Le carré de θ vaut cinq. Multiplier par cinq agit sur les deux directions, donc le polynôme caractéristique contient deux facteurs x − 5. Un seul s’annule déjà en cinq et donne le polynôme minimal. Les coefficients commencent par la constante.',
      'θ の二乗は 5 です。5 倍すると二方向とも 5 倍になるので、特性多項式には x − 5 が二つ現れます。一つだけでも 5 を代入して 0 になるので、それが最小多項式です。出力の係数は定数項から並びます。',
    ),
    '(x-5)^2=x^2-10x+25',
  ),
  worked(
    'integralbasis',
    3,
    '{FieldEmbeddings[NumberField[{-5,0,1}]],FieldSignature[{-5,0,1}]}',
    t('Is there an imaginary part?', 'Y a-t-il une partie imaginaire ?', '虚部があるのでしょうか？'),
    t(
      'The roots of x² − 5 are both real. FieldEmbeddings approximates them numerically and can leave a tiny imaginary rounding residue. FieldSignature gives the exact counts, two real embeddings and no complex-conjugate pairs.',
      'Les racines de x² − 5 sont réelles. FieldEmbeddings les approche numériquement et peut laisser un infime résidu imaginaire d’arrondi. FieldSignature donne le compte exact, deux plongements réels et aucune paire complexe.',
      'x² − 5 の根はどちらも実数です。FieldEmbeddings は数値近似なので、丸めによる微小な虚部が残ることがあります。FieldSignature は実埋め込み 2 個、複素共役の組 0 個と正確に数えます。',
    ),
  ),

  worked(
    'recurrences',
    3,
    '{PreviousPrime[9],LucasL[7],Fibonacci[8]+Fibonacci[6]}',
    t('What changes on a ring of prime size?', 'Et pour un anneau de taille première ?', '素数個の輪では？'),
    t(
      'PreviousPrime selects the greatest prime strictly below nine, namely seven. For seven numbered spaces, either leave the seam free and tile seven in a row or bridge it with a double and tile the remaining five. Twenty-one plus eight gives the seventh Lucas number, 29.',
      'PreviousPrime choisit le plus grand nombre premier strictement inférieur à neuf, soit sept. Pour sept cases numérotées, la jonction reste libre et on pave sept cases, ou un double la franchit et on en pave cinq. Vingt et un plus huit donnent le nombre de Lucas d’indice sept, 29.',
      'PreviousPrime は 9 より小さい最大の素数 7 を選びます。番号の付いた 7 マスの輪では、継ぎ目が空く場合の 7 マスと、2 マスタイルでまたぐ場合の残り 5 マスを数えます。21 と 8 を足すと第 7 リュカ数の 29 です。',
    ),
    'L_7=F_8+F_6=21+8=29',
  ),
  worked(
    'clocks',
    2,
    '{MultiplicativeOrder[3,7],MultiplicativeOrder[5,7],PowerMod[3,6,7],PowerModSec[3,6,7]}',
    t(
      'Why do two different multipliers work?',
      'Pourquoi deux multiplicateurs conviennent-ils ?',
      '二つの倍率で一周できるのはなぜ？',
    ),
    t(
      'Three times five is fifteen, leaving one on the seven-mark dial. Multiplication by five undoes a multiplication by three. The two paths therefore trace the same six marks in opposite orders. The two power commands both confirm that six multiplications by three return to one.',
      'Trois fois cinq donne quinze, soit un sur le cadran à sept repères. Multiplier par cinq défait la multiplication par trois. Les deux parcours suivent donc les six mêmes repères en sens opposés. Les deux commandes de puissance confirment le retour à un en six multiplications par trois.',
      '3 と 5 の積は 15 で、7 で割ると 1 余ります。5 倍は 3 倍を元に戻すので、同じ 6 目盛りを逆順に巡れます。二つのべき乗コマンドで、3 倍を 6 回行うと 1 に戻ることを確かめます。',
    ),
    '3\\cdot5=15\\equiv1\\pmod7',
  ),
]
