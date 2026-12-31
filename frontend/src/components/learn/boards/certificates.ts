import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'certificates',
  title: t(
    'How can we prove a number is prime?',
    'Comment prouver qu’un nombre est premier ?',
    '素数だとどうやって証明する？',
  ),
  subtitle: t(
    'Follow three short arguments from a repeating pattern to a count of points.',
    'Suivons trois raisonnements, d’un motif répétitif à un décompte de points.',
    '繰り返す模様から点の個数まで、三つの証明の考え方をたどります。',
  ),
  lessons: [
    {
      id: 'pocklington',
      title: t('A return to one', 'Un retour à un', '1 に戻るまで'),
      references: ['PowerMod', 'GCD', 'ProvePrime'],
      expression: '{PowerMod[5,96,97],PowerMod[5,48,97],GCD[95,97],ProvePrime[97]}',
      steps: [
        {
          heading: t('Find the small side', 'Trouver le petit côté', '短い辺に注目する'),
          body: t(
            'A prime is a whole number greater than one whose only positive divisors are one and itself. A composite like 96 can be arranged in a rectangle with both sides longer than one. At least one side is no longer than the square root. To prove 97 prime we can rule out any small prime divisor.',
            'Un nombre premier est un entier supérieur à un qui n’a que un et lui-même comme diviseurs positifs. Un composé comme 96 forme un rectangle de côtés entiers supérieurs à un. Le petit côté ne dépasse pas la racine carrée. Pour prouver que 97 est premier, il suffit d’exclure les petits diviseurs premiers.',
            '素数は 1 より大きく、正の約数が 1 と自分だけの整数です。合成数 96 は両辺が 1 より大きい整数の長方形に並べられます。短い辺は平方根以下。97 の素数性を示すには小さな素因数を除外すれば十分です。',
          ),
          formula: '9<\\sqrt{97}<10',
        },
        {
          heading: t('Multiply and keep the remainder', 'Multiplier et garder le reste', '掛けて余りを残す'),
          body: t(
            'Start at one. Multiply by five and keep the remainder after dividing by 97. Repeat. After 96 steps we are back at one. Halfway around, the remainder was 96, just one step below zero on this circular scale.',
            'Partons de un. Multiplions par cinq et gardons le reste de la division par 97. Recommençons. Après 96 pas on revient à un. À mi-chemin le reste valait 96, juste avant zéro sur cette échelle circulaire.',
            '1 から始め、5 を掛けて 97 で割った余りを残し、これを繰り返します。96 回後に 1 に戻ります。半分の 48 回では余りが 96 で、円形の目盛りでは 0 の一つ手前です。',
          ),
          formula: '5^{96}\\equiv1,\\quad 5^{48}\\equiv-1\\pmod{97}',
          animated: true,
        },
        {
          heading: t('Force a long cycle', 'Imposer un long cycle', '長い周期が必要になる'),
          body: t(
            'Any prime divisor p of 97 sees the return at 96 and misses it at 48 because 95 and 97 share no divisor above one. A cycle length dividing 96 but not 48 must contain the whole factor 32. For a prime p the cycle divides p − 1. Thus p is at least 33, well past our cutoff. This is Pocklington’s idea.',
            'Pour tout diviseur premier p de 97 le retour a lieu à 96 et pas à 48 car 95 et 97 sont premiers entre eux. Une période qui divise 96 sans diviser 48 contient tout le facteur 32. Pour p premier la période divise p − 1. Donc p vaut au moins 33, bien au-delà du seuil. C’est l’idée de Pocklington.',
            '97 の任意の素因数 p でも 96 回で戻り、48 回では戻りません。95 と 97 は互いに素だからです。96 を割り 48 を割らない周期は 32 の倍数です。素数 p では周期は p − 1 を割るため p は少なくとも 33。先ほどの境界を超えます。これがポックリントンの考え方です。',
          ),
          formula: '96=32\\cdot3,\\qquad 48=16\\cdot3',
        },
      ],
    },
    {
      id: 'bls',
      title: t('A second boundary', 'Un second seuil', 'もう一つの境界'),
      references: ['PowerMod', 'GCD', 'PerfectSquareQ', 'ProvePrime'],
      expression: '{PowerMod[3,88,89],PowerMod[3,44,89],GCD[87,89],PerfectSquareQ[5],ProvePrime[89]}',
      steps: [
        {
          heading: t('Stop just short', 'S’arrêter un peu trop tôt', '少しだけ届かない'),
          body: t(
            'Try 89 with multiplier three. We get a return at 88 and −1 halfway. The power of two in 88 is eight, so every possible prime divisor leaves remainder one on division by eight. Eight falls short of the square root. How can we still finish?',
            'Essayons 89 avec le multiplicateur trois. Retour à 88 et −1 à mi-chemin. La puissance de deux dans 88 est huit, donc chaque diviseur premier possible vaut un de plus qu’un multiple de huit. Huit reste sous la racine carrée. Comment conclure ?',
            '89 で今度は 3 を掛けます。88 回で戻り、半分で −1。88 に含まれる 2 のべきは 8 なので、どの素因数も 8 で割ると 1 余ります。8 は平方根に少し届きません。どうすればよいでしょうか。',
          ),
          formula: '88=8\\cdot11,\\quad 8<\\sqrt{89}',
        },
        {
          heading: t('Rule out three sides', 'Exclure trois dimensions', '三辺は無理と分かる'),
          body: t(
            'Imagine stacking blocks in three directions instead. Each prime divisor would be bigger than eight. Even an eight-by-eight-by-eight box holds 512 blocks. A composite 89 would have to be a product of exactly two primes, counting repetitions.',
            'Imaginons des blocs empilés en trois dimensions. Chaque diviseur premier dépasserait huit. Même une boîte de huit sur huit sur huit contient 512 blocs. Si 89 était composé, il serait produit d’exactement deux nombres premiers, avec répétition éventuelle.',
            '今度は三方向に積みます。素因数はどれも 8 より大きいはずです。8 × 8 × 8 だけでも 512 個。もし 89 が合成数なら、重複も含めてちょうど二つの素数の積しかありえません。',
          ),
          formula: '\\sqrt[3]{89}<8<\\sqrt{89}',
        },
        {
          heading: t('A square that cannot exist', 'Un carré impossible', 'ありえない平方数'),
          body: t(
            'Write the two hypothetical sides as 8a + 1 and 8b + 1. Expanding gives 8ab + a + b = 11. Since a and b are positive integers, ab must be one and a + b must be three. Their squared difference would equal five, impossible for integers. This is a small example of the Brillhart–Lehmer–Selfridge refinement.',
            'Écrivons les côtés supposés 8a + 1 et 8b + 1. Après développement, 8ab + a + b = 11. Les entiers a et b étant positifs, ab doit valoir un et a + b trois. Le carré de leur différence vaudrait cinq, impossible pour des entiers. C’est un exemple du raffinement de Brillhart, Lehmer et Selfridge.',
            '仮の二辺を 8a + 1 と 8b + 1 と書きます。展開すると 8ab + a + b = 11。a、b は正の整数なので ab は 1、a + b は 3 でなければなりません。差の平方が 5 になってしまい、整数では不可能。ブリルハート、レーマー、セルフリッジによる改良の小さな例です。',
          ),
          formula: '(a-b)^2=(a+b)^2-4ab=9-4=5',
        },
      ],
    },
    {
      id: 'points',
      title: t(
        'When a curve holds too many points',
        'Quand une courbe porte trop de points',
        '曲線上の点が多すぎるとき',
      ),
      references: ['ProvePrime', 'N'],
      expression: '{N[(1+17^(1/4))^2],ProvePrime[13],ProvePrime[17]}',
      steps: [
        {
          heading: t('Draw with remainders', 'Dessiner avec des restes', '余りで描く'),
          body: t(
            'Use a grid from 0 to 16 in both directions. Mark a point whenever the two sides of the equation give the same remainder after division by 17. At x = 0 both 5 and 12 work. We find twelve ordinary points. An elliptic curve has an extra point called infinity, making thirteen.',
            'Prenons une grille de 0 à 16 sur chaque axe. Marquons les points où les deux membres donnent le même reste modulo 17. En x = 0, les valeurs 5 et 12 conviennent. On trouve douze points ordinaires. La courbe elliptique a aussi un point à l’infini, soit treize en tout.',
            '両軸とも 0 から 16 の格子で、式の両辺を 17 で割った余りが一致する点に印をつけます。x = 0 では 5 と 12 が使えます。普通の点が 12 個。楕円曲線には無限遠点も一つあり、合わせて 13 個です。',
          ),
          formula: 'y^2\\equiv x^3+6x+8\\pmod{17}',
        },
        {
          heading: t('A limit on the number of seats', 'Une limite au nombre de places', '座席数の上限'),
          body: t(
            'Hasse’s theorem says an elliptic curve over a prime field of size p holds at most (1 + √p)² points. If a prime divisor p were at most √17, a nonsingular curve there could hold at most nine. Thirteen distinct points could never fit. This is the geometric idea behind elliptic curve primality proving, or ECPP.',
            'Le théorème de Hasse limite à (1 + √p)² le nombre de points d’une courbe elliptique sur le corps à p éléments, p premier. Pour un diviseur premier p au plus égal à √17, une courbe lisse aurait au plus neuf points. Treize n’y tiendraient jamais. C’est l’idée géométrique de la preuve de primalité par courbes elliptiques, ou ECPP.',
            'ハッセの定理によれば、要素数が素数 p の体上の楕円曲線の点は (1 + √p)² 個以下です。もし素因数 p が √17 以下なら、そこで特異点のない曲線の点は最大 9 個。13 個は入りません。これが楕円曲線による素数証明 ECPP の幾何学的な発想です。',
          ),
          formula: '(1+\\sqrt[4]{17})^2\\approx9.18<13',
        },
        {
          heading: t('Check every link', 'Vérifier chaque maillon', '一つずつ確かめる'),
          body: t(
            'The picture alone leaves a gap. Could points merge after reducing modulo a smaller prime? An ECPP certificate includes checks ensuring a nonsingular curve and a point of proven prime order q there. Its q distinct multiples exceed the bound. A smaller certificate proves q prime. ProvePrime handles our tiny numbers directly. They illustrate the argument.',
            'L’image seule laisse une question. Des points pourraient-ils se confondre modulo un premier plus petit ? Un certificat ECPP vérifie la régularité de la courbe et garantit un point d’ordre premier q dans chaque réduction. Ses q multiples distincts dépassent la borne. Un certificat plus petit établit que q est premier. ProvePrime traite directement nos petits exemples illustratifs.',
            '図だけでは、小さな素数を法としたときに点が重なるかもしれません。ECPP 証明書は各還元で曲線に特異点がなく、素数 q を位数とする点があることを保証します。その相異なる q 個の倍点が上限を超えます。q はより小さな証明書で確認します。説明用の小さな数は ProvePrime が直接判定します。',
          ),
          formula: 'q>(1+\\sqrt[4]n)^2',
        },
      ],
    },
  ],
} satisfies Course
