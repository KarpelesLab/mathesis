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
            'Any prime divisor p of 97 sees the same return to 1 after 96 steps. At 48 it sees −1, different from 1 because p is odd. The cycle length divides 96 and cannot divide 48. It needs all five factors of two, so it is at least 32. Only p − 1 nonzero places are available. Thus p is at least 33, beyond our cutoff. This is Pocklington’s idea.',
            'Tout diviseur premier p de 97 voit le même retour à 1 après 96 pas. Au pas 48 il voit −1, distinct de 1 car p est impair. La période divise 96 mais pas 48. Elle doit contenir les cinq facteurs deux, donc valoir au moins 32. Il n’y a que p − 1 places non nulles. Ainsi p vaut au moins 33, au-delà du seuil. C’est l’idée de Pocklington.',
            '97 のどの素因数 p で余りを取っても 96 歩後には 1 です。48 歩では −1。p は奇数なので 1 とは違います。周期は 96 を割り切り、48 は割り切りません。因数 2 が 5 個とも必要なので周期は最低 32。0 以外の場所は p − 1 個しかなく、p は 33 以上です。これがポックリントンの考え方です。',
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
            'A long cycle can rule out all small divisors. What if it falls just short? For 89, multiply by three each time. We return to 1 at step 88 and see −1 at step 44. The cycle length must include all three factors of two in 88. For any prime divisor p, the cycle length divides p − 1. So p has the form 8a + 1. But eight is below √89.',
            'Un cycle assez long exclut tous les petits diviseurs. Et s’il manque un peu de longueur ? Pour 89, multiplions par trois à chaque pas. On revient à 1 au pas 88 et on lit −1 au pas 44. La période doit contenir les trois facteurs deux de 88. Pour chaque diviseur premier p, elle divise p − 1. Donc p est de la forme 8a + 1. Or huit reste inférieur à √89.',
            '周期が長ければ小さな因数をすべて除けます。少し足りないときはどうでしょう。89 では毎回 3 倍すると 88 歩で 1、44 歩で −1 になります。周期は 88 の因数 2 を 3 個とも含みます。どの素因数 p に対しても周期は p − 1 を割り切るので、p は 8a + 1 の形です。でも 8 は √89 より小さい値です。',
          ),
          note: t(
            'For a prime p, Fermat’s little theorem gives a return after p − 1 steps when the multiplier is nonzero modulo p. The shortest cycle must therefore fit a whole number of times into p − 1.',
            'Pour un nombre premier p, le petit théorème de Fermat assure un retour après p − 1 pas si le multiplicateur est non nul modulo p. On doit donc pouvoir répéter le cycle le plus court un nombre entier de fois en p − 1 pas.',
            'p が素数で掛ける数が p の倍数でなければ、フェルマーの小定理から p − 1 歩後に元へ戻ります。したがって p − 1 歩の中に最短の周期が整数回分収まります。',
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
            'Suppose the two sides are 8a + 1 and 8b + 1. Multiply, subtract 1 from 89 and divide by 8 to get 8ab + a + b = 11. If ab were at least two, 8ab alone would exceed 11. So ab = 1 and a + b = 3. Their difference would have square five, impossible for integers. This illustrates the Brillhart–Lehmer–Selfridge refinement.',
            'Supposons les deux côtés égaux à 8a + 1 et 8b + 1. Développons, retranchons 1 de 89 et divisons par 8. On obtient 8ab + a + b = 11. Si ab valait au moins deux, 8ab dépasserait déjà 11. Donc ab = 1 et a + b = 3. Le carré de leur différence vaudrait cinq, impossible pour des entiers. C’est une illustration du raffinement de Brillhart, Lehmer et Selfridge.',
            '二辺が 8a + 1 と 8b + 1 だとします。積を展開し、89 から 1 を引いて 8 で割ると 8ab + a + b = 11。ab が 2 以上なら 8ab だけで 11 を超えます。したがって ab = 1 で a + b = 3。すると差の二乗が 5 となり、整数では不可能です。これがブリルハート、レーマー、セルフリッジによる改良の例です。',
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
            'We ruled out a rectangle by showing its sides could never fit. A geometric version asks whether a grid can hold enough points. On axes numbered 0 to 16, mark each pair giving equal remainders modulo 17 in the equation below. At x = 0, both 5² and 12² leave 8. There are twelve marked points. The elliptic curve includes one more, called the point at infinity.',
            'Nous avons exclu un rectangle en montrant qu’aucun couple de côtés ne convenait. Une version géométrique demande si une grille peut contenir assez de points. Sur deux axes de 0 à 16, marquons les couples donnant les mêmes restes modulo 17 dans l’équation. Pour x = 0, les carrés de 5 et 12 donnent tous deux un reste de 8. Aux douze points marqués de la courbe elliptique s’ajoute le point à l’infini.',
            '長方形の二辺が条件に合わないことを示しました。今度は格子に十分な数の点が収まるかを考えます。両軸を 0 から 16 まで取り、下の式の両辺を 17 で割った余りが等しい組に印を付けます。x = 0 なら 5² と 12² はどちらも余り 8。印を付けた 12 点に、楕円曲線では無限遠点という 1 点が加わります。',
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
            'Counting thirteen marks is only a clue. Some points could merge on a smaller grid. An ECPP certificate verifies that the curve stays smooth and that a point takes exactly q additions to return to the starting position. This guarantees q distinct positions. A smaller proof establishes that q is prime. Our tiny examples illustrate the idea. ProvePrime handles them directly.',
            'Compter treize points donne seulement un indice. Certains pourraient se confondre sur une grille plus petite. Un certificat ECPP vérifie que la courbe reste sans singularité et qu’il faut exactement q additions d’un point pour revenir au départ. Cela garantit q positions distinctes. Une preuve plus petite établit que q est premier. Nos exemples illustrent l’idée. ProvePrime les traite directement.',
            '13 点を数えただけでは手掛かりにすぎません。小さい格子では点が重なるかもしれません。ECPP の証明書は曲線に特異点がなく、同じ点をちょうど q 回足して初めて出発点に戻ることを確かめます。これで異なる位置が q 個あると分かります。q が素数であることは小さな証明で示します。ここでの小さな例は考え方を示すもので、ProvePrime は直接処理します。',
          ),
          formula: 'q>(1+\\sqrt[4]n)^2',
        },
      ],
    },
  ],
} satisfies Course
