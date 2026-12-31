import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'numbers',
  title: t('Number theory', 'Théorie des nombres', '数論'),
  subtitle: t(
    'Arrange beads into rows, tile a floor and discover why some clocks skip numbers.',
    'Rangez des perles, carrelez un sol et découvrez pourquoi certaines horloges sautent des nombres.',
    'ビーズを並べ、床にタイルを敷き、時計の針が飛ばす数を探します。',
  ),
  lessons: [
    {
      id: 'primes',
      title: t('When can we make a rectangle?', 'Peut-on former un rectangle ?', '長方形に並べられる？'),
      references: ['Factor', 'Divisors', 'PrimeQ'],
      expression: '{Divisors[24],Factor[24],PrimeQ[23]}',
      steps: [
        {
          heading: t('Count in rows', 'Compter par rangées', '列で数える'),
          body: t(
            'Lay out 24 beads in four equal rows. Six beads fit in each. With no leftovers, both four and six divide 24. Each is called a factor.',
            'Disposez 24 perles en quatre rangées égales. Chaque rangée en contient six. Rien ne reste. Quatre et six sont donc des diviseurs de 24.',
            'ビーズ 24 個を 4 段に並べると各段に 6 個、余りはありません。4 と 6 はどちらも 24 の約数です。',
          ),
          formula: '4\\cdot6=24',
        },
        {
          heading: t('Break the rows apart', 'Décomposer les rangées', 'さらに分ける'),
          body: t(
            'Split the four rows into two pairs. Split each row of six into two threes. We are down to twos and threes. Neither can be split further into a product of whole numbers greater than one. These are prime factors.',
            'Séparez les quatre rangées en deux paires, et chaque rangée de six en deux groupes de trois. Deux et trois ne se décomposent plus en produits d’entiers supérieurs à un. Ce sont des facteurs premiers.',
            '4 段を 2 段ずつ、各段の 6 個を 3 個ずつに分けます。2 と 3 は、どちらも 1 より大きい整数同士の積に分けられません。これが素因数です。',
          ),
          formula: '24=(2\\cdot2)(2\\cdot3)=2^3\\cdot3',
        },
        {
          heading: t('Remove a single bead', 'Retirer une seule perle', '一つ取り除く'),
          body: t(
            'With 23 beads, rows of two, three or four always leave a gap. Why stop there? A rectangle with both sides at least five would need 25 beads. Only one row of 23 works, up to turning it. So 23 is prime.',
            'Avec 23 perles, il manque toujours quelque chose par deux, trois ou quatre. Pourquoi s’arrêter là ? Deux côtés de cinq au moins exigent 25 perles. Il ne reste que la rangée de 23, à rotation près. Donc 23 est premier.',
            '23 個では、2、3、4 個ずつ並べると必ず穴ができます。両辺が 5 以上なら最低でも 25 個必要。向きを除けば 1 段に 23 個並べるしかないので、23 は素数です。',
          ),
          formula: '4^2<23<5^2',
        },
      ],
    },
    {
      id: 'euclid',
      title: t('The biggest square tile', 'Le plus grand carreau', '一番大きな正方形'),
      references: ['GCD', 'LCM'],
      expression: 'GCD[24,18]',
      steps: [
        {
          heading: t('From beads to a floor', 'Des perles au carrelage', 'ビーズから床へ'),
          body: t(
            'Put the missing bead back. Use the row of 24 to measure the width of a floor that is 18 units tall. How large can identical square tiles be if their edges line up and none is cut?',
            'Replacez la perle. La rangée de 24 mesure la largeur d’un sol de hauteur 18. Quelle taille maximale donner à des carreaux carrés identiques, alignés et sans découpe ?',
            '1 個戻して 24 個の列で床の幅を測ります。縦は 18。端をそろえ、切らずに敷き詰められる同じ正方形の最大の一辺は？',
          ),
        },
        {
          heading: t('Keep the leftover strip', 'Garder la bande restante', '余った帯を使う'),
          body: t(
            'Mark off a square of side 18. Any length that divides 24 and 18 also divides the difference, six. Conversely, a length that divides six and 18 divides their sum. The smaller problem has exactly the same answers.',
            'Délimitez un carré de côté 18. Tout diviseur de 24 et 18 divise leur différence, six. Inversement, un diviseur de six et 18 divise leur somme. Le problème réduit a les mêmes réponses.',
            '一辺 18 の正方形を取ると幅 6 が残ります。24 と 18 の両方を割り切る数は差の 6 も割り切り、6 と 18 を割り切る数は和の 24 も割り切ります。小さい問題に置き換えられました。',
          ),
          note: t(
            'A tile side must divide both dimensions. The largest whole number that does this is their greatest common divisor, written gcd.',
            'Le côté d’un carreau doit diviser les deux dimensions. Le plus grand entier qui convient est leur plus grand commun diviseur (PGCD), noté ici gcd.',
            'タイルの 1 辺は縦も横も割り切れる長さです。そのような整数で最大のものを最大公約数といい、ここでは gcd と書きます。',
          ),
          formula: '\\gcd(24,18)=\\gcd(18,6)',
        },
        {
          heading: t('A perfect fit', 'Un ajustement parfait', 'ぴったり収まる'),
          body: t(
            'Three squares of side six fill the strip. Twelve fill the original floor. No larger size could divide six. Replacing a pair by the smaller number and the remainder until nothing remains is Euclid’s algorithm.',
            'Trois carrés de côté six remplissent la bande. Douze couvrent le sol. Aucun côté plus grand ne divise six. Remplacer la paire par le plus petit nombre et le reste jusqu’à un reste nul est l’algorithme d’Euclide.',
            '一辺 6 の正方形 3 枚で帯が、12 枚で床全体が埋まります。6 より大きな数は 6 を割り切れません。小さい方の数と余りに置き換え、余りが 0 になるまで繰り返すのがユークリッドの互除法です。',
          ),
          formula: '18=3\\times6+0',
        },
      ],
    },
    {
      id: 'modular',
      title: t('Which marks can a clock reach?', 'Quelles heures peut-on atteindre ?', '時計で届く目盛りは？'),
      references: ['Mod', 'ModularInverse', 'GCD'],
      expression: '{Mod[18*4,24],ModularInverse[5,24]}',
      steps: [
        {
          heading: t('Bend the row into a dial', 'Courber la rangée', '一列を丸くする'),
          body: t(
            'Keep the 24 marks along the top of the floor and wrap them around a clock. Label the first zero. Moving 24 places brings us home. We only need the remainder after dividing by 24. The sign ≡ says two counts land on the same mark. One step and 25 steps both land on 1.',
            'Gardons les 24 repères du haut et enroulons-les sur un cadran. Partons de zéro. Avancer de 24 cases ramène au départ. Seul compte le reste de la division par 24. Le signe ≡ dit que deux trajets finissent sur la même marque. Un pas et 25 pas mènent tous deux à 1.',
            '上辺の 24 個の印を丸く並べて時計を作ります。最初は 0。24 進むと元に戻るので、24 で割った余りだけで位置が決まります。記号 ≡ は同じ目盛りに着くことを表します。1 歩でも 25 歩でも、着くのは 1 です。',
          ),
          formula: '25\\equiv1\\pmod{24}',
        },
        {
          heading: t('Jump eighteen at a time', 'Avancer de dix-huit', '18 ずつ進む'),
          body: t(
            'Starting at zero, an 18-step jump lands at 18, the next at 12, then six, then zero. The common factor six from our floor survives every jump and every wrap. It confines us to four marks.',
            'Depuis zéro, les sauts de 18 mènent à 18, puis 12, six et zéro. Le facteur commun six du carrelage subsiste à chaque saut et à chaque tour. Seuls quatre repères sont accessibles.',
            '0 から 18 ずつ進むと 18、12、6、0。先ほどの公約数 6 は、18 を足しても 24 を引いても残ります。届くのは 4 か所だけです。',
          ),
          note: t(
            'One jump takes us three tiles forward on a dial four tiles long. That is the same as one tile back.',
            'Un saut fait avancer de trois carreaux sur un cadran long de quatre carreaux. Cela revient à reculer d’un carreau.',
            'タイル 4 枚分で 1 周の時計を、1 回で 3 枚分進みます。これは 1 枚分戻るのと同じです。',
          ),
          formula: '24/\\gcd(24,18)=4',
        },
        {
          heading: t('A jump that reaches everyone', 'Un saut qui passe partout', 'すべての目盛りを訪れる'),
          body: t(
            'Switch to jumps of five. Five jumps add up to 25, just one past a full turn. Repeat that trick to advance by one as often as you like. Every mark is reachable. Five is its own multiplicative inverse modulo 24.',
            'Passons à des sauts de cinq. Cinq sauts donnent 25, soit un tour plus un. Répétons pour avancer d’une case autant de fois que voulu. Chaque repère est accessible. Cinq est son propre inverse modulo 24.',
            '5 ずつ進むと、5 回で 25、つまり一周と 1 です。これを繰り返せば 1 ずつ進めるので、すべての目盛りに届きます。24 を法として 5 の乗法逆元は 5 自身です。',
          ),
          formula: '5\\cdot5\\equiv1\\pmod{24}',
        },
      ],
    },
  ],
} satisfies Course
