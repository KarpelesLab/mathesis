import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'polynomials',
  title: t('Polynomial arithmetic', 'Calcul sur les polynômes', '多項式の計算'),
  subtitle: t(
    'A cube, two rods and three loose blocks. What factor is hidden in their total?',
    'Un cube, deux barres et trois blocs isolés. Quel facteur se cache dans le total ?',
    '立方体 1 個、棒 2 本、ばらの積み木 3 個。合計にどんな因数が隠れているでしょうか。',
  ),
  lessons: [
    {
      id: 'blocks',
      title: t('Keep a place for every power', 'Une place pour chaque puissance', 'べきごとに場所を作る'),
      references: ['CoefficientList', 'FromCoefficientList'],
      expression: '{CoefficientList[x^3+2*x+3,x],FromCoefficientList[{3,2,0,1},x]}',
      steps: [
        {
          heading: t('Count the little cubes', 'Compter les petits cubes', '小さな立方体を数える'),
          body: t(
            'Make a cube two blocks wide, two deep and two high. It takes eight blocks. Add two rods of length two and three loose blocks. Count the whole collection and you get fifteen.',
            'Construisons un cube de deux blocs de large, deux de profondeur et deux de haut. Il faut huit blocs. Ajoutons deux barres de longueur deux et trois blocs isolés. En tout, cela fait quinze blocs.',
            '縦、横、高さに積み木を 2 個ずつ並べて大きな立方体を作ります。積み木は 8 個です。長さ 2 の棒を 2 本、さらに 3 個をばらで置くと、合計は 15 個です。',
          ),
          formula: '2^3+2\\times2+3=15',
        },
        {
          heading: t('Let one length change', 'Faire varier une longueur', '一辺を変えてみる'),
          body: t(
            'Replace two with a length x. The cube now has x layers of x rows of x blocks. Each rod changes length too, while the loose blocks stay put. The expression that counts everything is a polynomial. Its largest power, three, is its degree.',
            'Remplaçons deux par une longueur x. Le cube a maintenant x couches de x rangées de x blocs. Les barres s’allongent aussi, les blocs isolés restent en place. L’expression qui compte le tout est un polynôme. Sa plus grande puissance, trois, est son degré.',
            '長さを 2 から x に変えます。立方体には x 個ずつ x 列が並び、それが x 層あります。棒の長さも変わりますが、ばらの積み木はそのままです。合計を表す式を多項式といい、最大の指数 3 が次数です。',
          ),
          formula: 'P(x)=x^3+2x+3',
          animated: true,
        },
        {
          heading: t('Leave an empty slot', 'Laisser une case vide', '空の欄を残す'),
          body: t(
            'Arrange the pieces in order of dimension. Three single blocks, two rods, no square sheets, one cube. These counts are the coefficients, starting at the constant. Keep the zero in the list. Removing it would turn our cube into a sheet.',
            'Rangeons les pièces par dimension. Trois blocs isolés, deux barres, aucune plaque carrée, un cube. Ce sont les coefficients, en commençant par la constante. Gardons le zéro dans la liste. Le retirer transformerait le cube en plaque.',
            '次元の順に並べます。ばら 3 個、棒 2 本、正方形の板 0 枚、立方体 1 個。定数項から順に並べたこれらの個数が係数です。リストの 0 を消すと立方体が板に変わってしまいます。',
          ),
          formula: '3+2x+0x^2+x^3\\longleftrightarrow [3,2,0,1]',
        },
      ],
    },
    {
      id: 'division',
      title: t('Divide with the coefficients', 'Diviser avec les coefficients', '係数だけで割る'),
      references: ['PolynomialQuotientRemainder', 'PolynomialDivideExact', 'FactorList'],
      expression: '{PolynomialQuotientRemainder[x^3+2*x+3,x+1,x],PolynomialDivideExact[x^3+2*x+3,x+1],FactorList[x^3+2*x+3,x]}',
      steps: [
        {
          heading: t('Test a possible factor', 'Essayer un facteur', '因数の候補を試す'),
          body: t(
            'Could the total always split into groups of x + 1? Divide the polynomial by x + 1. Its remainder must be constant because the divisor has degree one. Put x = −1 in the identity. The whole product vanishes, exposing the remainder. We can use a negative input as an algebraic test even though a length is positive.',
            'Peut-on toujours faire des groupes de x + 1 blocs ? Divisons par x + 1. Le diviseur est de degré un, donc le reste est constant. En remplaçant x par −1, le produit disparaît et révèle le reste. Même si une longueur est positive, le calcul algébrique permet ce test négatif.',
            '合計をいつでも x + 1 個ずつの組に分けられるでしょうか。多項式を x + 1 で割ります。割る式が 1 次なので余りは定数です。等式に x = −1 を代入すると積が消え、余りだけが残ります。実際の長さは正でも、式の検査には負の数を使えます。',
          ),
          formula: 'P(x)=(x+1)Q(x)+r,\\quad r=P(-1)',
        },
        {
          heading: t('Multiply, then add', 'Multiplier puis ajouter', '掛けてから足す'),
          body: t(
            'To recover the quotient too, read the coefficients backward, highest power first. Bring down the leading 1. Multiply it by −1 and add the next coefficient, zero. Repeat across the row. This is synthetic division. Each addition removes the contribution of the previous quotient term.',
            'Pour obtenir aussi le quotient, lisons les coefficients à l’envers, du plus haut degré au plus bas. Descendons le 1 initial. Multiplions-le par −1 et ajoutons le coefficient suivant, zéro. Répétons. C’est la division synthétique. Chaque addition retire la contribution du terme précédent du quotient.',
            '商も求めるため、次数の高い順に係数を逆から読みます。先頭の 1 を下ろします。−1 を掛けて次の係数 0 を足します。これを繰り返すのが組立除法です。各段階で商の一つ前の項から来る分を差し引いています。',
          ),
          formula: '1\\ \\to\\ 0-1=-1\\ \\to\\ 2+1=3\\ \\to\\ 3-3=0',
        },
        {
          heading: t('Separate the last number', 'Isoler le dernier nombre', '最後の数を切り離す'),
          body: t(
            'The last number is the remainder, zero. The others give the quotient in descending powers. Multiply back. The two square terms cancel and the linear terms combine. At length two, we can arrange the original fifteen blocks in five groups of three.',
            'Le dernier nombre est le reste, zéro. Les autres donnent le quotient par puissances décroissantes. Multiplions pour vérifier. Les termes carrés s’annulent et les termes linéaires se combinent. Pour une longueur de deux, les quinze blocs forment cinq groupes de trois.',
            '最後の 0 が余りです。その前の数は次数の高い順に並んだ商の係数です。掛け戻すと 2 次の項は打ち消し合い、1 次の項はまとまります。長さ 2 なら元の 15 個を 3 個ずつ 5 組に分けられます。',
          ),
          formula: 'P(x)=(x+1)(x^2-x+3)',
        },
      ],
    },
    {
      id: 'gcd',
      title: t('Find a common building block', 'Trouver un facteur commun', '共通の因数を見つける'),
      references: ['PolynomialGCD', 'PolynomialQuotientRemainder'],
      expression: '{PolynomialQuotientRemainder[x^3+2*x+3,x^2+3*x+2,x],PolynomialGCD[x^3+2*x+3,x^2+3*x+2,x]}',
      steps: [
        {
          heading: t('Compare two collections', 'Comparer deux collections', '二つの集まりを比べる'),
          body: t(
            'A second collection has a square sheet, three rods and two loose blocks. Its count is B. We want the highest-degree polynomial that divides both counts exactly. At x = 2 the two totals are 15 and 12. Their shared groups of three are a clue, but one length cannot prove a polynomial identity.',
            'Une autre collection contient une plaque carrée, trois barres et deux blocs isolés. Appelons son total B. Cherchons le polynôme de plus haut degré qui divise exactement les deux totaux. En x = 2, on obtient 15 et 12. Les groupes de trois sont un indice, mais une seule longueur ne prouve pas une identité.',
            'もう一組には正方形の板 1 枚、棒 3 本、ばらの積み木 2 個があります。合計を B とします。両方の式を割り切る多項式のうち最も次数の高いものを探します。x = 2 なら合計は 15 と 12。3 個ずつに分けられるのは手がかりですが、一つの長さだけでは恒等式は証明できません。',
          ),
          formula: 'B(x)=x^2+3x+2',
        },
        {
          heading: t('Keep the remainder', 'Garder le reste', '余りを残す'),
          body: t(
            'Divide P by B. The remainder is 9x + 9. Any shared factor of P and B must also divide the difference P − (x − 3)B. Conversely a factor of B and this difference divides P when we add back the product. The smaller pair has exactly the same common divisors.',
            'Divisons P par B. Le reste vaut 9x + 9. Tout facteur commun de P et B divise aussi la différence P − (x − 3)B. Inversement, un facteur de B et de cette différence divise P quand on rajoute le produit. La paire de degrés plus faibles a les mêmes diviseurs communs.',
            'P を B で割ると余りは 9x + 9 です。P と B の共通因数は差 P − (x − 3)B も割り切ります。逆に B とこの差の共通因数は、積を足して戻した P も割り切ります。次数を下げても共通の約数は同じです。',
          ),
          formula: 'P=(x-3)B+9(x+1)',
        },
        {
          heading: t('Stop at zero', 'S’arrêter au reste nul', '余りが 0 で止まる'),
          body: t(
            'Over rational coefficients we can divide the remainder by nine to make its leading coefficient one. Now B divides exactly by x + 1. The last nonzero remainder, normalized in this way, is the monic greatest common divisor. This is Euclid’s algorithm applied to polynomials.',
            'Sur les rationnels, divisons le reste par neuf pour rendre son coefficient dominant égal à un. Alors B se divise exactement par x + 1. Le dernier reste non nul ainsi normalisé est le plus grand commun diviseur unitaire. C’est l’algorithme d’Euclide pour les polynômes.',
            '有理数係数では余りを 9 で割って最高次係数を 1 にできます。B はこの x + 1 で割り切れます。最後の 0 でない余りをこのように整えたものが、最高次係数 1 の最大公約多項式です。多項式に対するユークリッドの互除法です。',
          ),
          formula: 'B=(x+2)(x+1),\\quad\\gcd(P,B)=x+1',
        },
      ],
    },
  ],
} satisfies Course
