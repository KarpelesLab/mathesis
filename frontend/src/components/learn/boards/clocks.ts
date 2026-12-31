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
            'At time two only the five-mark dial needs to advance one place. Can we do that while both keep ticking? Wait six ticks. The small dial completes exactly two turns. The large one completes a turn plus one extra step. ExtendedGCD finds the whole counts in this difference.',
            'Au temps deux, seul le cadran à cinq marques doit avancer d’un cran. Peut-on y arriver en laissant tourner les deux ? Attendons six battements. Le petit fait exactement deux tours. Le grand fait un tour et un pas de plus. ExtendedGCD trouve les coefficients entiers de cette différence.',
            '時刻 2 では 5 目盛りの時計だけを 1 進めたいところです。両方動かしたままできるでしょうか。6 拍待つと小さい時計はちょうど 2 周、大きい時計は 1 周ともう 1 目盛りです。ExtendedGCD でこの差を作る整数の組が分かります。',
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
            'Adding one at each tick sends a hand all the way around a dial. What if we double its reading instead? Start at 1 on a seven-mark dial. Doubling 4 gives 8, which wraps to 1. The first return takes three ticks. That count is the multiplicative order of 2 modulo 7.',
            'Ajouter un à chaque battement fait le tour du cadran. Et si l’on doublait la valeur à chaque fois ? Partons de 1 sur un cadran à sept marques. Le double de 4 vaut 8, qui revient sur 1 après un tour. Le premier retour prend trois battements. Ce nombre est l’ordre multiplicatif de 2 modulo 7.',
            '毎回 1 を足すと針はすべての目盛りを回ります。代わりに毎回 2 倍するとどうでしょう。7 目盛りの時計で 1 から始めます。4 の 2 倍は 8 で、1 周すると 1。初めて戻るまでの 3 拍を、7 を法とする 2 の乗法位数と呼びます。',
          ),
          formula: '1\\to2\\to4\\to1',
        },
        {
          heading: t('Triple instead', 'Tripler la valeur', '3 倍に替える'),
          body: t(
            'Try multiplying by three. From 3 we jump to 9, which wraps to 2, then to 6. This time we visit all six nonzero marks. On a prime-sized dial these are exactly the marks we can divide by. A multiplier that visits them all from 1 is called a primitive root. Here 3 and 5 both work.',
            'Essayons de multiplier par trois. De 3 on saute à 9, donc à 2 après un tour, puis à 6. Cette fois les six marques non nulles sont visitées. Sur un cadran de taille première, ce sont exactement les valeurs par lesquelles on peut diviser. Un multiplicateur qui les atteint toutes depuis 1 est une racine primitive. Ici 3 et 5 conviennent.',
            '今度は 3 倍します。3 から 9 に進むと、1 周して 2、次は 6 です。今回は 0 以外の 6 目盛りすべてを通ります。目盛りの数が素数なら、これらはちょうど割り算に使える数です。1 から始めて全部を訪れるような掛け数を原始根と呼びます。ここでは 3 と 5 が使えます。',
          ),
          note: t(
            'PrimitiveRoot gives one multiplier, here 3. PrimitiveRootList gives the full list, 3 and 5.',
            'PrimitiveRoot donne un multiplicateur, ici 3. PrimitiveRootList fournit la liste complète, 3 et 5.',
            'PrimitiveRoot は一例として 3 を返します。PrimitiveRootList ならすべての候補 3 と 5 が得られます。',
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
            'Multiplying by 3 twice on the seven-mark dial takes 1 to 2. Which other multiplier does that? The mark 4 is also −3 after a full turn, and squaring removes the minus sign. SqrtMod returns 4 here. On an odd prime dial, the Jacobi symbol gives +1 for a nonzero square and −1 for a nonzero mark that is no square.',
            'Sur le cadran à sept marques, multiplier deux fois par 3 mène de 1 à 2. Quel autre nombre convient ? La marque 4 représente aussi −3 à un tour près. Le carré efface le signe moins. SqrtMod donne ici 4. Sur un cadran de taille première impaire, le symbole de Jacobi vaut +1 pour un carré non nul et −1 pour un nombre non nul qui n’est pas un carré.',
            '7 目盛りの時計で 1 を 2 回 3 倍すると 2 になります。ほかに同じ結果になる数は？ 4 は 1 周分を引くと −3 で、二乗すれば負号が消えます。SqrtMod はここで 4 を返します。目盛りの数が奇素数なら、0 以外の目盛りのヤコビ記号は、二乗で届くなら +1、届かないなら −1 です。',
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
            'A square on a fifteen-mark dial would also be a square after wrapping onto dials of sizes three and five. Their possible squares, shown in green, both miss 2. The Jacobi symbol multiplies the two signs. Two negative signs give +1, even though no square lands at 2 modulo 15.',
            'Un carré sur un cadran de quinze marques doit encore être un carré sur les cadrans de trois et cinq marques. Leurs carrés possibles, en vert, manquent tous le 2. Le symbole de Jacobi multiplie les signes. Deux signes négatifs donnent +1, bien qu’aucun carré n’atteigne 2 modulo 15.',
            '15 目盛りで二乗して届く数は、3 目盛りと 5 目盛りに移しても二乗で届きます。緑の目盛りが二乗で届く場所で、どちらにも 2 はありません。ヤコビ記号では二つの負の符号を掛けて +1 になりますが、15 を法として二乗で 2 になる数はありません。',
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
          note: t(
            'The sign for a denominator of two is a convention. It records the remainder modulo eight. It does not ask whether an odd number is a square modulo two.',
            'Le signe pour le dénominateur deux est une convention qui dépend du reste modulo huit. Il n’indique pas si un entier impair est un carré modulo deux.',
            '分母 2 の符号は 8 で割った余りで決まる規約です。奇数が 2 を法として平方数かどうかを判定するものではありません。',
          ),
          formula: '\\left(\\frac3{8}\\right)=(-1)^3=-1',
        },
      ],
    },
  ],
} satisfies Course
