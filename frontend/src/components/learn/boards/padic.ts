import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'padic',
  title: t('Can eleven be close to two?', 'Onze peut-il être proche de deux ?', '11 は 2 に近い？'),
  subtitle: t(
    'Sort numbers by their last digits and follow a growing sequence of whole numbers towards a half.',
    'Triez les nombres par leurs derniers chiffres et suivez une suite croissante d’entiers qui tend vers un demi.',
    '下の桁から数を分類し、大きくなる整数が 2 分の 1 に近づく様子を追います。',
  ),
  lessons: [
    {
      id: 'addresses',
      title: t('Addresses in base three', 'Des adresses en base trois', '3 進法の住所'),
      references: ['Mod', 'BaseForm'],
      expression: '{Mod[2,9],Mod[11,9],Mod[20,9],BaseForm[{2,11,20},3]}',
      steps: [
        {
          heading: t('Twenty-seven neighbours', 'Vingt-sept voisins', '27 個の数'),
          body: t(
            'List the integers from zero to twenty-six. Usually neighbours are one step apart. Suppose instead we file the numbers by what remains after division by three. Which numbers will share a drawer with two?',
            'Écrivons les entiers de zéro à vingt-six. D’habitude, deux voisins ont une unité d’écart. Classons-les plutôt selon le reste de la division par trois. Quels nombres partageront le tiroir du deux ?',
            '0 から 26 までを並べます。普通なら 1 だけ離れた数が隣です。今度は 3 で割った余りで引き出しに分けましょう。2 と同じ引き出しに入るのはどれでしょう。',
          ),
        },
        {
          heading: t('Three drawers', 'Trois tiroirs', '三つの引き出し'),
          body: t(
            'Adding three leaves the remainder unchanged. So two, five, eight and every third number after that share a drawer. In base three every digit is 0, 1 or 2. The drawer number is the last digit.',
            'Ajouter trois ne change pas le reste. Deux, cinq, huit, puis un nombre sur trois, vont dans le même tiroir. En base trois, les chiffres sont 0, 1 et 2. Le numéro du tiroir est le dernier chiffre.',
            '3 を足しても余りは変わりません。2、5、8 と、3 個おきの数が同じ引き出しです。3 進法の数字は 0、1、2。引き出しの番号が一番右の桁です。',
          ),
          formula: '2\\equiv5\\equiv8\\pmod3',
        },
        {
          heading: t('Three trays in each drawer', 'Trois cases par tiroir', 'さらに三つずつ分ける'),
          body: t(
            'Use the next digit to split each drawer in three. Matching two digits means the difference is a multiple of nine. The highlighted tray holds 2, 11 and 20. Write leading zeros to make their common ending visible.',
            'Le chiffre suivant partage chaque tiroir en trois. Si deux chiffres de fin coïncident, la différence est multiple de neuf. La case marquée contient 2, 11 et 20. Ajoutons des zéros à gauche pour rendre visible la fin commune.',
            '次の桁で各引き出しを三つに分けます。下 2 桁が一致するなら差は 9 の倍数。印の付いた小箱には 2、11、20 が入ります。左を 0 で埋めると末尾の一致が見えます。',
          ),
          note: t(
            'Read the places from right to left as ones, threes and nines. The label 102 means one nine, no threes and two ones, giving 11.',
            'De droite à gauche, on lit les unités, les groupes de trois et les groupes de neuf. L’étiquette 102 indique un neuf, aucun trois et deux unités. Cela donne 11.',
            '右から 1 の位、3 の位、9 の位です。102 は 9 が一つ、3 はなく、1 が二つなので 11 です。',
          ),
          formula: '2=(002)_3,\\quad11=(102)_3,\\quad20=(202)_3',
        },
      ],
    },
    {
      id: 'distance',
      title: t('A different ruler', 'Une autre règle graduée', '別の物差し'),
      references: ['PadicAbs', 'PadicDigits'],
      expression: '{PadicAbs[11-2,3],PadicAbs[5-2,3],PadicAbs[11-5,3]}',
      steps: [
        {
          heading: t('Count matching digits', 'Compter les chiffres communs', '一致する桁を数える'),
          body: t(
            'Turn the base-three drawers into a ruler. Different last digits give distance one. For every matching digit from the right, divide the distance by three. The numbers 2 and 11 both end in 02, so their distance is 1/9. Equivalently 11 − 2 = 9 contains exactly two factors of three. This count is the 3-adic valuation.',
            'Transformons les tiroirs de la base trois en règle. Si les derniers chiffres diffèrent, la distance vaut un. Pour chaque chiffre commun en partant de la droite, divisons-la par trois. Les écritures de 2 et 11 finissent par 02, d’où une distance de 1/9. Leur différence 9 contient exactement deux facteurs trois. Ce nombre est la valuation 3-adique.',
            '3 進数の引き出しを物差しにします。末尾の数字が違えば距離は 1。右から順に同じ桁が続く間、1 桁ごとに距離を 3 で割ります。2 と 11 は末尾の 02 が一致するので距離は 1/9。差の 9 に因数 3 がちょうど二つあることと同じです。この個数が 3 進付値です。',
          ),
          formula: 'v_3(11-2)=2,\\qquad d_3(2,11)=3^{-2}',
        },
        {
          heading: t('Bring five back', 'Faire revenir le cinq', '5 を戻す'),
          body: t(
            'Five shares their drawer but misses their tray. Both differences, three and six, have only one factor of three. Five sits exactly as far from eleven as from two. The closer pair forms the short side of a triangle.',
            'Cinq est dans le même tiroir, mais dans une autre case. Les deux différences, trois et six, n’ont qu’un facteur trois. Cinq est aussi loin de onze que de deux. La paire la plus proche forme le petit côté d’un triangle.',
            '5 は引き出しは同じでも小箱が別です。差の 3 と 6 はどちらも 3 を一つだけ含みます。5 は 11 と 2 から同じ距離にあり、近い二数が三角形の短い辺を作ります。',
          ),
          formula: 'd_3(2,5)=d_3(5,11)=\\frac13',
        },
        {
          heading: t('A stronger triangle rule', 'Une règle du triangle plus forte', '三角不等式が強くなる'),
          body: t(
            'If a and b share their last k digits and b and c do too, a and c must share at least those k digits. So the direct distance can never exceed the longer leg of a detour. This is called an ultrametric. Any prime p can play the role of three.',
            'Si a et b ont les mêmes k derniers chiffres et que b et c aussi, alors a et c en ont au moins k en commun. La distance directe ne dépasse jamais la plus longue étape d’un détour. Cette distance est ultramétrique. Tout nombre premier p peut remplacer trois.',
            'a と b の下 k 桁が一致し、b と c もそうなら、a と c も少なくとも下 k 桁が一致します。直行距離は、迂回したときの長いほうの辺を超えません。これを超距離と呼びます。3 の代わりにどんな素数 p も使えます。',
          ),
          formula: 'd_p(a,c)\\le\\max\\{d_p(a,b),d_p(b,c)\\}',
        },
      ],
    },
    {
      id: 'limits',
      title: t('Approaching a half', 'S’approcher de la moitié', '2 分の 1 に近づく'),
      references: ['PadicDigits', 'PadicAbs', 'Mod'],
      expression: '{PadicDigits[1/2,3,6],PadicAbs[2-1/2,3],PadicAbs[5-1/2,3],PadicAbs[14-1/2,3]}',
      steps: [
        {
          heading: t('Double the last digit', 'Doubler le dernier chiffre', '末尾の桁を 2 倍する'),
          body: t(
            'Matching more digits on the right means getting closer. Can we build a number whose double gets closer and closer to 1? It would represent one half. Start with its last base-three digit. Of 0, 1 and 2, only 2 doubles to a number ending in 1.',
            'Plus on partage de chiffres à droite, plus on est proche. Peut-on construire un nombre dont le double s’approche de 1 ? Il représenterait un demi. Commençons par le dernier chiffre en base trois. Parmi 0, 1 et 2, seul 2 donne un double finissant par 1.',
            '右から一致する桁が多いほど近くなります。2 倍した値が 1 にどんどん近づく数を作れるでしょうか。それが 1/2 の表し方になります。まず 3 進数の末尾から。0、1、2 のうち、2 倍したときに末尾が 1 になるのは 2 だけです。',
          ),
          formula: '2\\cdot2=4=(11)_3\\equiv1\\pmod3',
        },
        {
          heading: t('Grow the number to the left', 'Allonger le nombre vers la gauche', '左に桁を足す'),
          body: t(
            'Twice 2 overshoots 1 by 3. Add 3 to our guess and the overshoot grows to 3 + 2 × 3 = 9. Now 5, written 12 in base three, doubles to 101. Add 9 next. Each extra leading 1 triples the overshoot, so it ends in one more zero in base three.',
            'Le double de 2 dépasse 1 de 3. Ajoutons 3 à notre essai. L’excès passe à 3 + 2 × 3 = 9. Ainsi 5, écrit 12 en base trois, donne 101 en doublant. Ajoutons ensuite 9. Chaque nouveau 1 à gauche triple l’excès et ajoute un zéro à sa droite en base trois.',
            '2 を 2 倍すると 1 より 3 大きくなります。候補に 3 を足すと、超過分は 3 + 2 × 3 = 9。こうして 5 は 3 進法で 12、その 2 倍は 101 です。次は 9 を足します。左端に 1 を加えるたびに超過分が 3 倍になり、3 進法の末尾に 0 が一つ増えます。',
          ),
          formula: '2\\cdot2=3+1,\\quad2\\cdot5=9+1,\\quad2\\cdot14=27+1',
        },
        {
          heading: t('Larger and closer', 'Plus grand et plus proche', '大きく、そして近くなる'),
          body: t(
            'After n digits our integer differs from one half by three to the power n divided by two. The denominator adds no factor of three. Its 3-adic distance from a half therefore tends to zero. The notebook lists the digits from the units place outwards, starting 2, 1, 1.',
            'Après n chiffres, l’écart à un demi est trois puissance n divisé par deux. Le dénominateur n’ajoute aucun facteur trois. La distance 3-adique à un demi tend donc vers zéro. Le carnet liste les chiffres en partant des unités, d’abord 2, 1, 1.',
            'n 桁の整数と 2 分の 1 の差は、3 の n 乗を 2 で割った数です。分母の 2 は 3 の個数に影響しないので、3 進距離は 0 に近づきます。ノートでは一の位から順に 2、1、1 と表示されます。',
          ),
          note: t(
            'For a fraction, count factors of three in the numerator and subtract the count in the denominator. Here that leaves n.',
            'Pour une fraction, comptez les facteurs trois au numérateur et retirez ceux du dénominateur. Ici, il en reste n.',
            '分数では分子の因数 3 の個数から分母の個数を引きます。ここでは n 個残ります。',
          ),
          formula: '\\left\\lvert\\frac{3^n+1}{2}-\\frac12\\right\\rvert_3=3^{-n}\\to0',
        },
      ],
    },
  ],
} satisfies Course
