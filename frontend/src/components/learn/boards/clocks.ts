import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'clocks',
  title: t('Clocks that meet again', 'Quand les horloges se retrouvent', '時計が再びそろうとき'),
  subtitle: t(
    'Synchronise two dials, then change the movement from adding to multiplying and squaring.',
    'Synchronisez deux cadrans puis remplacez les additions par des multiplications et des carrés.',
    '二つの時計を合わせ、足し算の動きを掛け算や二乗に変えます。',
  ),
  lessons: [
    {
      id: 'meeting',
      title: t('Line up two dials', 'Aligner deux cadrans', '二つの時計を合わせる'),
      references: ['ExtendedGCD', 'ChineseRemainder'],
      expression: '{ExtendedGCD[3,5],ChineseRemainder[{2,3},{3,5}]}',
      steps: [
        {
          heading: t('One tick, two readings', 'Un tic, deux indications', '一刻で二つの表示'),
          body: t(
            'Start a three-mark dial and a five-mark dial at zero. Both move one mark per tick. At two ticks both read two. We want two on the smaller dial and three on the larger.',
            'Deux cadrans de trois et cinq repères partent de zéro. Chacun avance d’un cran par tic. Au deuxième tic ils indiquent deux. Nous voulons deux sur le petit et trois sur le grand.',
            '3 目盛りと 5 目盛りの時計を 0 から同時に一つずつ進めます。2 回後は両方 2。小さい時計が 2、大きい時計が 3 になる時を探します。',
          ),
          formula: 't\\equiv2\\pmod3,\\quad t\\equiv3\\pmod5',
        },
        {
          heading: t('Move one dial alone', 'Avancer un seul cadran', '片方だけ進める'),
          body: t(
            'Two full turns of the small dial cost six ticks, one beyond a turn of the larger dial. ExtendedGCD finds the whole coefficients two and minus one that make this difference.',
            'Deux tours du petit cadran prennent six tics, soit un de plus qu’un tour du grand. ExtendedGCD donne les coefficients entiers deux et moins un qui réalisent cette différence.',
            '小さい時計の 2 周は 6 回。大きい時計の 1 周より一つ多いので、大きい方だけ一つ進められます。ExtendedGCD はこの差を作る係数 2 と −1 を求めます。',
          ),
          formula: '2\\cdot3-1\\cdot5=1',
        },
        {
          heading: t('Meet again after fifteen', 'Se retrouver quinze tics après', '15 回後に再びそろう'),
          body: t(
            'Add six to our starting time of two. Eight gives the requested readings. The next repeat takes a multiple of both periods, first fifteen. ChineseRemainder gives the smallest nonnegative time.',
            'Ajoutons six au temps deux. Huit donne les indications voulues. Il faut ensuite un multiple commun des périodes, le premier étant quinze. ChineseRemainder donne le plus petit temps positif ou nul.',
            '2 回に 6 回を足すと 8 回で目的の表示です。次に同じ表示になるには両周期の公倍数、最短で 15 回必要です。ChineseRemainder は最小の非負の時刻を返します。',
          ),
          formula: 't=8+15k',
        },
      ],
    },
    {
      id: 'orbits',
      title: t('Multiply at each tick', 'Multiplier à chaque tic', '一刻ごとに掛ける'),
      references: [
        'PowerMod',
        'PowerModSec',
        'MultiplicativeOrder',
        'CarmichaelLambda',
        'PrimitiveRoot',
        'PrimitiveRootList',
      ],
      expression:
        '{PowerMod[3,6,7],PowerModSec[3,6,7],MultiplicativeOrder[2,7],CarmichaelLambda[7],PrimitiveRoot[7],PrimitiveRootList[7]}',
      steps: [
        {
          heading: t('Double the reading', 'Doubler la valeur', '目盛りを 2 倍する'),
          body: t(
            'On a dial marked zero to six, start at one and double the reading each time. At eight we wrap to one. The first return takes three steps. This count is the multiplicative order of two modulo seven.',
            'Sur un cadran de zéro à six, partons de un et doublons à chaque étape. Huit ramène à un. Ce premier retour en trois pas donne l’ordre multiplicatif de deux modulo sept.',
            '0 から 6 の時計で 1 から毎回 2 倍します。8 は一周して 1。初めて戻るまでの 3 回が、7 を法とする 2 の乗法位数です。',
          ),
          formula: '1\\to2\\to4\\to1',
        },
        {
          heading: t('Triple instead', 'Tripler la valeur', '3 倍に替える'),
          body: t(
            'Try three as multiplier. All six nonzero marks appear before the return. A multiplier visiting every invertible mark is called a primitive root. PrimitiveRoot finds three. PrimitiveRootList gives both three and five.',
            'Essayons trois. Les six repères non nuls apparaissent avant le retour. Un multiplicateur qui visite chaque valeur inversible est une racine primitive. PrimitiveRoot trouve trois. PrimitiveRootList donne trois et cinq.',
            '3 倍すると戻る前に 0 以外の 6 点すべてを通ります。逆数を持つ全目盛りを巡る倍率を原始根と呼びます。PrimitiveRoot は 3、PrimitiveRootList は 3 と 5 を返します。',
          ),
          formula: '1\\to3\\to2\\to6\\to4\\to5\\to1',
        },
        {
          heading: t('One return time for all', 'Un retour commun', '共通の周期'),
          body: t(
            'Six ticks bring every nonzero multiplier back to one, and three requires the full six. CarmichaelLambda gives this shortest shared time. PowerMod computes a power on the dial. PowerModSec gives the same value here for an odd dial size and nonnegative exponent.',
            'Six tics ramènent à un pour tout multiplicateur non nul. Trois exige les six. CarmichaelLambda donne cette période commune minimale. PowerMod calcule une puissance sur le cadran. PowerModSec donne ici la même valeur avec un module impair et un exposant positif ou nul.',
            'どの 0 以外の倍率でも 6 回で 1 に戻り、3 倍には 6 回必要です。CarmichaelLambda はこの最短共通周期です。PowerMod はべき乗の余りを求めます。法が奇数で指数が非負のここでは PowerModSec でも同じです。',
          ),
          formula: '3^6\\equiv1\\pmod7',
        },
      ],
    },
    {
      id: 'squares',
      title: t('Which marks are squares?', 'Quels repères sont des carrés ?', '二乗で届く目盛り'),
      references: ['SqrtMod', 'JacobiSymbol', 'KroneckerSymbol'],
      expression: '{SqrtMod[2,7],JacobiSymbol[2,7],JacobiSymbol[2,15],KroneckerSymbol[3,8]}',
      steps: [
        {
          heading: t('Fold opposite steps together', 'Réunir les pas opposés', '反対向きの目盛りを重ねる'),
          body: t(
            'Three and four are opposite displacements from zero. Their squares both land at two. SqrtMod returns one root, here four. For an odd prime dial, the Jacobi symbol of a nonzero mark is positive one if it is a square and negative one otherwise.',
            'Trois et quatre correspondent à des déplacements opposés. Leurs carrés tombent sur deux. SqrtMod rend une racine, ici quatre. Pour un module premier impair, le symbole de Jacobi d’un repère non nul vaut un pour un carré et moins un sinon.',
            '3 と 4 は 0 から逆向きに同じだけ進む位置です。二乗はどちらも 2。SqrtMod は根の一つ、ここでは 4 を返します。奇素数を法とする 0 以外の目盛りのヤコビ記号は平方なら 1、それ以外は −1 です。',
          ),
          formula: '3^2\\equiv4^2\\equiv2\\pmod7',
        },
        {
          heading: t(
            'When a positive sign misleads',
            'Quand le signe positif trompe',
            '正の符号だけでは分からない',
          ),
          body: t(
            'On a fifteen-mark dial the Jacobi symbol multiplies the signs from three and five. Two is a square on neither dial. The two negative signs give a positive sign, yet two cannot be a square modulo fifteen.',
            'Avec quinze repères, le symbole de Jacobi multiplie les signes obtenus pour trois et cinq. Deux n’est un carré sur aucun des deux cadrans. Les deux signes négatifs donnent un résultat positif, sans racine modulo quinze.',
            '法が 15 なら 3 と 5 での符号を掛けます。2 はどちらでも平方ではないので −1 同士の積は正ですが、15 を法としても平方ではありません。',
          ),
          formula: '\\left(\\frac2{15}\\right)=(-1)(-1)=1',
        },
        {
          heading: t('An even dial', 'Un cadran pair', '偶数の時計'),
          body: t(
            'The Kronecker symbol extends the sign rule to even denominators. For a denominator of two, odd numerators congruent to 1 or 7 modulo eight give +1. The other two odd marks give −1. For denominator eight, use that sign three times.',
            'Le symbole de Kronecker étend la règle aux dénominateurs pairs. Pour deux au dénominateur, les numérateurs impairs valant 1 ou 7 modulo huit donnent +1, les deux autres −1. Pour huit, multiplions trois fois ce signe.',
            'クロネッカー記号は偶数の分母にも使えます。分母 2 では奇数の分子を 8 で割った余りが 1、7 なら +1、残り二つなら −1。分母 8 ではその符号を 3 回掛けます。',
          ),
          formula: '\\left(\\frac3{8}\\right)=(-1)^3=-1',
        },
      ],
    },
  ],
} satisfies Course
