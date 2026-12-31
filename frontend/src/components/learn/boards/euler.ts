import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'euler',
  title: t('Euler products', 'Produits eulériens', 'オイラー積'),
  subtitle: t(
    'Can one choice per prime build every positive integer exactly once?',
    'Un choix par nombre premier suffit-il à produire chaque entier positif une seule fois ?',
    '素数ごとに一つずつ選んで、正の整数を一度ずつ作れるでしょうか。',
  ),
  lessons: [
    {
      id: 'powers',
      title: t('Choose the number of doublings', 'Choisir le nombre de doublements', '何度 2 倍するかを選ぶ'),
      references: ['EulerCoefficients', 'DirichletSum'],
      expression: '{EulerCoefficients[{1,-1},5],1+1/4+1/16+1/64}',
      steps: [
        {
          heading: t('Start with one tile', 'Partir d’un carreau', 'タイル 1 枚から始める'),
          body: t(
            'Start with one tile. Each time you copy the whole pile and add the copy, the size doubles. After three doublings you have eight tiles. The little exponent counts the doublings, so exponent zero leaves the original tile.',
            'Partons d’un carreau. Chaque fois qu’on copie tout le tas et qu’on ajoute la copie, la taille double. Au bout de trois fois on a huit carreaux. Le petit exposant compte les doublements. À l’exposant zéro il reste le carreau initial.',
            'タイル 1 枚から始めます。山全体を複製して加えるたびに 2 倍になり、3 回で 8 枚です。右上の小さな指数は 2 倍にした回数。0 回なら初めの 1 枚です。',
          ),
          formula: '2^0=1,\\quad2^1=2,\\quad2^2=4,\\quad2^3=8',
        },
        {
          heading: t('Shrink the price', 'Réduire le prix', '重みを小さくする'),
          body: t(
            'Give number n a weight of one over its square. Doubling n quarters the weight. Put all the possible choices side by side, including the choice to do nothing.',
            'Donnons au nombre n un poids égal à l’inverse de son carré. Doubler n divise le poids par quatre. Alignons tous les choix possibles, y compris celui de ne rien faire.',
            '数 n に 2 乗の逆数を重みとしてつけます。n を 2 倍すると重みは 4 分の 1。何もしない選択も含めて、すべてを横に並べます。',
          ),
          formula: 'S=1+\\tfrac14+\\tfrac1{16}+\\tfrac1{64}+\\cdots',
        },
        {
          heading: t('Shift the row one place', 'Décaler d’une case', '一つずらして重ねる'),
          body: t(
            'Multiply the row by a quarter. Every term now lines up with the next one in the original. Subtract the shifted row and only one remains. This geometric sum is the Euler factor for two at exponent two.',
            'Multiplions la rangée par un quart. Chaque terme coïncide avec le suivant de la rangée initiale. En soustrayant, seul le premier reste. Cette somme géométrique est le facteur eulérien de deux à l’exposant deux.',
            '列全体を 4 で割ると、各項が元の列の次の項と一致します。ずらした列を引くと 1 だけ残ります。この等比級数の和が指数 2 での素数 2 のオイラー因子です。',
          ),
          formula: 'S-\\tfrac14 S=1\\ \\Rightarrow\\ S=\\tfrac43',
          note: t(
            'A prime is a whole number above one divisible only by one and itself. Its Euler factor is the sum of the weights of its powers, including the zeroth power.',
            'Un nombre premier est un entier supérieur à un divisible seulement par un et lui-même. Son facteur eulérien additionne les poids de ses puissances, puissance zéro comprise.',
            '素数は 1 より大きく 1 と自分だけで割り切れる整数です。そのべきの重みを 0 乗から足したものがオイラー因子です。',
          ),
        },
      ],
    },
    {
      id: 'product',
      title: t('One direction per prime', 'Une direction par nombre premier', '素数ごとに方向を増やす'),
      references: ['DirichletMultiplicativeQ', 'RealFunction'],
      expression: '{DirichletMultiplicativeQ[{1,1,1,1,1,1}],4/3*9/8,RealFunction["zeta",{2}]}',
      steps: [
        {
          heading: t('Let three climb the rows', 'Faire monter les puissances de trois', '縦には 3 倍ずつ進む'),
          body: t(
            'The row for two sums to 4/3. Tripling gives another row, with weights 1, 1/9, 1/81 and so on, totalling 9/8. Cross the two rows to make a grid. Move right to double, down to triple. Two steps right and one down land at twelve. Multiplying the two geometric sums gives one term per cell. Its weight is the reciprocal square of the number in that cell.',
            'La ligne de deux vaut 4/3. En triplant on obtient les poids 1, 1/9, 1/81 et ainsi de suite, de somme 9/8. Croisons ces deux lignes pour former une grille. Vers la droite, doublons. Vers le bas, triplons. Deux pas à droite et un en bas mènent à douze. Le produit des deux sommes géométriques donne un terme par case, pondéré par l’inverse du carré de son nombre.',
            '2 の列の和は 4/3。3 倍する列の重みは 1、1/9、1/81 と続き、和は 9/8。二つの列を交差させて表を作ります。右へ進むと 2 倍、下へ進むと 3 倍です。右に 2 歩、下に 1 歩で 12。二つの等比級数の積には各マスに対応する項があり、重みはその数の 2 乗の逆数です。',
          ),
          formula: '\\frac1{4^2}\\frac1{3^2}=\\frac1{12^2}',
        },
        {
          heading: t('Where is five?', 'Où est le cinq ?', '5 はどこ？'),
          body: t(
            'No amount of doubling and tripling reaches five. Make another copy of the grid with every label multiplied by five. More copies account for two or more factors of five. Unique prime decomposition prevents duplicates.',
            'Aucun doublement ni triplement ne donne cinq. Ajoutons une grille où chaque nombre est multiplié par cinq. D’autres grilles accueillent les puissances suivantes de cinq. L’unicité de la décomposition en facteurs premiers exclut les doublons.',
            '2 倍と 3 倍だけでは 5 に届きません。表のすべての数を 5 倍した層を加えます。5 を 2 回以上掛けた層も続きます。素因数分解が一意なので重複はありません。',
          ),
        },
        {
          heading: t('Open all directions', 'Ouvrir toutes les directions', 'すべての方向を開く'),
          body: t(
            'Include each prime in turn. Every positive integer appears exactly once, using finitely many primes. The weights are positive and the series converges, so regrouping gives Euler’s product for the zeta function at two.',
            'Ajoutons chaque nombre premier à son tour. Tout entier positif apparaît une seule fois avec un nombre fini de facteurs. La série converge et ses termes sont positifs. Le regroupement donne le produit eulérien de zêta en deux.',
            '素数を順に加えます。どの正の整数も有限個の素数を使ってちょうど一度現れます。重みは正で級数は収束するので、まとめ直すとゼータ関数の 2 でのオイラー積になります。',
          ),
          formula: '\\zeta(2)=\\prod_{p\\ \\mathrm{prime}}\\frac1{1-p^{-2}}',
          note: t(
            'The symbol ∏ means multiply. The product on the right collects the same weights as the single sum 1 + 1/4 + 1/9 + 1/16 + …',
            'Le symbole ∏ signifie multiplier. Le produit de droite regroupe les mêmes poids que la somme 1 + 1/4 + 1/9 + 1/16 + …',
            '記号 ∏ は掛け合わせる意味です。右の積は 1 + 1/4 + 1/9 + 1/16 + … と同じ重みを集めます。',
          ),
        },
      ],
    },
    {
      id: 'inverse',
      title: t('Undo the product', 'Inverser le produit', '積を逆にする'),
      references: ['DirichletInverse', 'DirichletConvolve', 'MertensM', 'PowerFreeCount'],
      expression: '{DirichletInverse[{1,1,1,1,1,1,1,1,1,1,1,1}],MertensM[12],PowerFreeCount[2,12]}',
      steps: [
        {
          heading: t('Switch each factor upside down', 'Retourner chaque facteur', '各因子を逆数にする'),
          body: t(
            'For a prime p the geometric row adds up to 1/(1 − p⁻ˢ). Keep s = 2 for the reciprocal-square example. Taking the reciprocal replaces each infinite row by two choices. Skip a prime with weight +1 or take it once with a minus sign. Taking both two and three gives a plus at six. Four never appears because we cannot take two twice.',
            'Pour un nombre premier p, la ligne géométrique vaut 1/(1 − p⁻ˢ). Gardons s = 2 pour les inverses de carrés. Passer à l’inverse remplace chaque rangée infinie par deux choix. Ignorer un nombre premier donne +1, le prendre une fois donne un signe moins. Choisir deux et trois donne un plus en six. Quatre manque, car on ne peut pas reprendre deux.',
            '素数 p の等比級数は 1/(1 − p⁻ˢ) です。平方の逆数の例では s = 2 として読みます。逆数を取ると各素数について選択肢は二つです。選ばなければ +1、1 回選べば負号がつきます。2 と 3 を選ぶと 6 は正です。2 は二度選べないので 4 は出てきません。',
          ),
          formula: '(1-2^{-s})(1-3^{-s})=1-2^{-s}-3^{-s}+6^{-s}',
        },
        {
          heading: t('Read the signs', 'Lire les signes', '符号を読み取る'),
          body: t(
            'The resulting coefficient is the Möbius function μ. A repeated prime gives zero. Otherwise the sign alternates with the number of primes taken. Count nonzero entries to count square-free numbers, or add the signs to get the Mertens sum.',
            'Le coefficient obtenu est la fonction de Möbius μ. Un facteur premier répété donne zéro. Sinon le signe alterne avec le nombre de facteurs choisis. Compter les termes non nuls donne les entiers sans facteur carré. Les additionner donne la somme de Mertens.',
            '係数がメビウス関数 μ です。同じ素因数が重なれば 0、それ以外は選んだ素数の個数で符号が交互に変わります。0 以外の項の個数は平方因子のない数の個数で、符号つきの和はメルテンス関数です。',
          ),
          formula: '\\sum_{n\\le12}\\mu(n)=-2',
          note: t(
            'At 12 we have 2 × 2 × 3, so μ(12) = 0. At 10 we have two different primes, so μ(10) = +1.',
            'Comme 12 = 2 × 2 × 3, on a μ(12) = 0. Pour 10 les deux nombres premiers sont distincts, donc μ(10) = +1.',
            '12 は 2 × 2 × 3 なので μ(12) = 0。10 では異なる二つの素数を使うので μ(10) = +1 です。',
          ),
        },
        {
          heading: t('Pair the divisors', 'Associer les diviseurs', '約数を組にする'),
          body: t(
            'Multiply back by the original series. At twelve, add μ over all divisors. Pair each square-free divisor without two with the one obtained by including it. Their signs cancel. The same argument works for any n above one by choosing one of its primes. Only the coefficient of one survives.',
            'Remultiplions par la série initiale. En douze, additionnons μ sur les diviseurs. Associons à chaque diviseur sans facteur carré qui ne contient pas deux celui qui le contient en plus. Les signes s’annulent. Pour tout n supérieur à un, il suffit de choisir un de ses facteurs premiers. Seul le coefficient de un subsiste.',
            '元の級数を掛け戻します。12 では全約数の μ を足します。平方因子がなく 2 を含まない約数と、それに 2 を掛けた約数の符号は逆です。1 より大きい数ならどれでも素因数を一つ選べば同じ議論ができ、1 の係数だけが残ります。',
          ),
          formula: '\\sum_{d\\mid12}\\mu(d)=1-1-1+0+1+0=0',
        },
      ],
    },
  ],
} satisfies Course
