import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'decimal',
  title: t('What does the last zero mean?', 'À quoi sert le dernier zéro ?', '末尾のゼロにはどんな意味がある？'),
  subtitle: t(
    'Paint a hundred cells, find fractions that never end and see how rounding can shift a total.',
    'Coloriez cent cases, repérez les décimales infinies et voyez comment l’arrondi modifie un total.',
    '100 個のマスを塗り、終わらない小数と、丸めが合計に与える影響を調べます。',
  ),
  lessons: [
    {
      id: 'places',
      title: t('A hundred pieces', 'Cent petits morceaux', '100 個の小さなマス'),
      references: ['DecimalParts', 'DecimalForm'],
      expression: '{DecimalForm[5/4],DecimalParts["1.25"],DecimalParts["1.2500"]}',
      steps: [
        {
          heading: t('One full square', 'Un carré entier', '正方形 1 枚'),
          body: t(
            'Let a square stand for one litre of paint. Draw ten equal strips. Each is a tenth of a litre. A second square holds another litre, but for now we only need two strips from it.',
            'Un carré représente un litre de peinture. Traçons dix bandes égales de un dixième de litre chacune. Un second carré représente un autre litre, mais prenons seulement deux de ses bandes.',
            '正方形 1 枚をペンキ 1 リットルとします。10 等分した帯は 1 本が 0.1 リットル。2 枚目にも 1 リットル入りますが、まずは帯 2 本分だけ使います。',
          ),
          formula: '1+2\\times10^{-1}=1.2',
        },
        {
          heading: t('Five more cells', 'Cinq cases de plus', 'さらに 5 マス'),
          body: t(
            'Cut each strip into ten cells. Half a strip adds five cells to the twenty already filled on the right. We can now count the paint in hundredths, including the hundred cells on the left.',
            'Découpons chaque bande en dix cases. Une demi-bande ajoute cinq cases aux vingt déjà remplies à droite. Comptons le tout en centièmes, avec les cent cases de gauche.',
            '帯をそれぞれ 10 等分します。右側で塗った 20 マスに、帯の半分に当たる 5 マスを加えます。左の 100 マスも合わせ、全体を 100 分の 1 単位で数えられます。',
          ),
          formula: '1.25=125\\times10^{-2}',
        },
        {
          heading: t('Zoom inside one cell', 'Agrandir une case', '1 マスを拡大する'),
          body: t(
            'Split every cell into another hundred. Nothing moves at the edge of the paint. The same amount now fills 12,500 smaller cells. Writing “1.2500” preserves five significant digits in the notebook. The extra zeros alone tell us nothing about the accuracy of a measuring jug.',
            'Divisons chaque case en cent. La peinture couvre la même surface, soit 12 500 petites cases. Écrire « 1.2500 » entre guillemets garde cinq chiffres significatifs dans le carnet. Les zéros seuls ne garantissent en rien la justesse du verre doseur.',
            '各マスをさらに 100 等分しても、塗った範囲は変わりません。小さなマスなら 12,500 個です。ノートでは "1.2500" と引用符で囲むと有効 5 桁を保てます。ゼロだけでは計量カップの正確さは分かりません。',
          ),
          formula: '1.2500=12500\\times10^{-4}',
        },
      ],
    },
    {
      id: 'endings',
      title: t('Will the digits stop?', 'Les chiffres vont-ils s’arrêter ?', 'いつか終わる小数？'),
      references: ['TerminatingDecimalQ', 'DecimalForm'],
      expression: '{TerminatingDecimalQ[7/40],DecimalForm[7/40],TerminatingDecimalQ[1/3],DecimalForm[1/3,6]}',
      steps: [
        {
          heading: t('Share one litre among eight', 'Partager un litre en huit', '1 リットルを 8 等分する'),
          body: t(
            'A litre fits exactly into our decimal grid. Will an eighth of a litre fit too? Give each of eight cups one tenth. Trade the remaining two tenths for twenty hundredths. Give each cup two of those. The four left over make forty thousandths. Five per cup uses the last drop.',
            'Un litre tient exactement sur notre quadrillage décimal. Et un huitième de litre ? Versons un dixième dans chacun des huit gobelets. Échangeons les deux dixièmes restants contre vingt centièmes. Donnons-en deux à chacun. Il en reste quatre, soit quarante millièmes. Cinq par gobelet suffisent pour tout répartir.',
            '1 リットルは十進のマスで正確に表せました。1/8 リットルならどうでしょう。8 個のカップに 0.1 ずつ注ぎ、残りの 0.2 を 0.01 のマス 20 個に替えます。各カップに 2 マスずつ配ると残りは 4 マス。0.001 が 40 個なので、5 個ずつで最後の一滴まで配れます。',
          ),
          formula: '\\frac18=0.1+0.02+0.005=0.125',
        },
        {
          heading: t('Try three cups', 'Avec trois gobelets', '3 個のコップなら'),
          body: t(
            'Ten tenths split three ways give three to each cup with one left. Exchange that one for ten smaller pieces. Again each cup gets three with one left. The leftover keeps recreating the same division.',
            'Dix dixièmes donnent trois parts par gobelet et il en reste une. Échangeons-la contre dix parts plus petites. Encore trois par gobelet et un reste de un. Le même partage recommence sans fin.',
            '10 個を 3 人で分けると、3 個ずつで余り 1 個。それを 10 個の小さな単位に換えると、また 3 個ずつで余り 1 個。余りが同じ割り算を何度でも生み出します。',
          ),
          formula: '\\frac13=0.333\\ldots',
        },
        {
          heading: t('Check the denominator first', 'Examiner d’abord le dénominateur', '先に分母を見る'),
          body: t(
            'A decimal ending after k places is a fraction over ten to the power k. That denominator contains only twos and fives. After cancelling common factors, these are exactly the primes allowed downstairs. For 7/40 two more fives turn 40 into 1,000.',
            'Un décimal à k chiffres après la virgule s’écrit sur dix à la puissance k. Ce dénominateur ne contient que des deux et des cinq. Après simplification, ce sont exactement les facteurs premiers permis au dénominateur. Pour 7/40, deux cinq de plus changent 40 en 1 000.',
            '小数第 k 位で終わる数は、10 の k 乗を分母にできます。その素因数は 2 と 5 だけ。約分した分母がこの二つ以外の素因数を持たないことが、有限小数になる条件です。7/40 では 5 を二つ補うと分母が 1000 になります。',
          ),
          note: t(
            'Multiply top and bottom by any missing twos or fives until the denominator has equal numbers of each. Every pair makes a ten.',
            'Multipliez le haut et le bas par les facteurs deux ou cinq qui manquent pour en avoir autant de chaque sorte au dénominateur. Chaque paire fait dix.',
            '分母の因数 2 と 5 の個数が同じになるように不足分を分子と分母に掛けると、1 組ごとに 10 になります。',
          ),
          formula: '\\frac7{2^3\\cdot5}=\\frac{7\\cdot5^2}{10^3}=0.175',
        },
      ],
    },
    {
      id: 'rounding',
      title: t('Exactly halfway', 'Juste au milieu', 'ちょうど中間なら'),
      references: ['DecimalForm', 'DecimalParts'],
      expression:
        '{DecimalForm[5/4,2,"HalfUp"],DecimalForm[5/4,2,"HalfEven"],DecimalForm[27/20,2,"HalfEven"],DecimalForm[2*(5/4),2]}',
      steps: [
        {
          heading: t('A scale with fewer marks', 'Une échelle moins fine', '目盛りを粗くする'),
          body: t(
            'Even a decimal that ends may have more digits than a jug can show. On a jug marked in tenths, 1.25 litres lies midway between 1.2 and 1.3. So does 1.35 between 1.3 and 1.4. If we round each tie upward, how much extra paint appears in the total?',
            'Même un décimal fini peut avoir plus de chiffres que notre verre doseur. Avec des graduations au dixième, 1,25 litre tombe au milieu de 1,2 et 1,3. De même, 1,35 est à mi-chemin entre 1,3 et 1,4. Si l’on arrondit chaque fois vers le haut, de combien le total augmente-t-il ?',
            '小数が有限でも、計量カップの目盛りより細かいことがあります。0.1 リットル刻みでは、1.25 は 1.2 と 1.3 の中間。1.35 も 1.3 と 1.4 の中間です。ちょうど中間なら毎回上に丸めると、ペンキの合計はどれだけ多くなるでしょう。',
          ),
          formula: '1.25+1.35=2.60\\quad\\to\\quad1.3+1.4=2.7',
        },
        {
          heading: t('Look for an even neighbour', 'Chercher le voisin pair', '隣の偶数を探す'),
          body: t(
            'The notebook’s default, HalfEven, looks at the last digit we keep. Only in a tie, choose the neighbour ending in an even digit. For 1.25 that is 1.2. For 1.35 it is 1.4. The two errors here cancel.',
            'En cas d’égalité seulement, la règle par défaut HalfEven retient le voisin dont le dernier chiffre est pair. Pour 1,25 on garde 1,2 et pour 1,35 on garde 1,4. Ici les deux erreurs se compensent.',
            'ノートの既定の HalfEven は、ちょうど中間のときだけ、残す最後の桁が偶数になる方を選びます。1.25 は 1.2 に、1.35 は 1.4 に。ここでは二つの誤差が打ち消し合います。',
          ),
          formula: '1.2+1.4=2.6',
        },
        {
          heading: t('Decide when to round', 'Choisir le moment de l’arrondi', 'いつ丸めるかを決める'),
          body: t(
            'Take two equal portions of 1.25 instead. Even rounding sends both down. Adding the rounded portions loses a tenth. If only the total needs two significant digits, keep the exact fractions until the final operation.',
            'Prenons maintenant deux portions de 1,25. L’arrondi au pair les abaisse toutes les deux. On perd un dixième en additionnant les arrondis. Si seul le total exige deux chiffres significatifs, gardons les fractions exactes jusqu’au dernier calcul.',
            '今度は 1.25 を 2 杯。偶数丸めでは両方が下がり、丸めた後で足すと 0.1 足りません。合計だけ有効 2 桁にしたいなら、最後まで正確な分数で計算します。',
          ),
          formula: '1.2+1.2=2.4\\quad\\ne\\quad2\\cdot\\frac54=2.5',
        },
      ],
    },
  ],
} satisfies Course
