import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'divisors',
  title: t('The numbers a sieve leaves behind', 'Les nombres qui passent le crible', 'ふるいに残る数'),
  subtitle: t(
    'Start with twelve beads, remove multiples and find the longest stretch with nothing left.',
    'Partez de douze perles, enlevez les multiples et trouvez la plus longue série sans survivant.',
    '12 個のビーズから始め、倍数を除いて、何も残らない最長区間を探します。',
  ),
  lessons: [
    {
      id: 'pairs',
      title: t('Count and add the divisors', 'Compter et additionner les diviseurs', '約数を数えて足す'),
      references: ['DivisorSigma', 'Radical', 'MoebiusMu'],
      expression: '{DivisorSigma[0,12],DivisorSigma[1,12],Radical[12],MoebiusMu[12],MoebiusMu[6]}',
      steps: [
        {
          heading: t('Which lengths fit?', 'Quelles longueurs conviennent ?', '何個ずつ並べる？'),
          body: t(
            'Line up twelve beads. A group of three fits four times. A group of four fits three times. Each successful grouping gives two divisors paired by multiplication.',
            'Alignons douze perles. Un groupe de trois tient quatre fois et un groupe de quatre tient trois fois. Chaque regroupement exact fournit une paire de diviseurs.',
            'ビーズ 12 個を並べます。3 個ずつなら 4 組、4 個ずつなら 3 組。余りのない分け方ごとに、掛け合わせて元の数になる約数の組が見つかります。',
          ),
          formula: '1\\cdot12=2\\cdot6=3\\cdot4',
        },
        {
          heading: t('Count or weigh', 'Compter ou peser', '個数と合計'),
          body: t(
            'Give each divisor one vote and the total is six. Give it its own value as weight and the total is 28. DivisorSigma raises every divisor to a chosen power before adding. Power zero counts and power one sums.',
            'Un vote par diviseur donne six. Avec la valeur de chacun pour poids on obtient 28. DivisorSigma élève chaque diviseur à la puissance choisie avant la somme. Zéro compte, un additionne.',
            '約数ごとに 1 票なら合計 6。値そのものを重みにすると 28 です。DivisorSigma は各約数を指定の指数でべき乗して足します。指数 0 なら個数、1 なら合計です。',
          ),
          formula: '1+2+3+4+6+12=28',
        },
        {
          heading: t('Ignore a repeated prime', 'Retirer les répétitions', '重複する素数を除く'),
          body: t(
            'Twelve contains two twice and three once. Radical keeps each prime once. The Möbius function gives zero for a repeated prime. Without repeats, start at one and flip sign per prime. Six gives positive one.',
            'Douze contient deux fois deux et une fois trois. Radical garde chaque premier une seule fois. La fonction de Möbius vaut zéro si un premier se répète. Sinon on part de un et on change de signe par premier. Six donne un.',
            '12 は 2 が二つ、3 が一つです。Radical は各素数を一度だけ使います。メビウス関数は重複があれば 0、なければ 1 から素数ごとに符号を反転します。6 なら +1 です。',
          ),
          formula: '\\operatorname{rad}(12)=6,\\quad\\mu(12)=0,\\quad\\mu(6)=1',
        },
      ],
    },
    {
      id: 'totient',
      title: t('Who survives?', 'Qui reste ?', '残るのは？'),
      references: ['EulerPhi', 'InverseTotient', 'TotientQ'],
      expression: '{EulerPhi[12],InverseTotient[4],TotientQ[3]}',
      steps: [
        {
          heading: t('Remove the multiples', 'Éliminer les multiples', '倍数を取り除く'),
          body: t(
            'Label the beads one to twelve. Cross out every multiple of two or three. The remaining numbers share no prime factor with twelve. They are coprime to it. Euler’s totient counts them.',
            'Numérotons les perles de un à douze. Rayons les multiples de deux ou de trois. Les autres ne partagent aucun facteur premier avec douze. L’indicatrice d’Euler les compte.',
            '1 から 12 まで番号を振り、2 または 3 の倍数を消します。残る数は 12 と素因数を共有せず、12 と互いに素です。その個数をオイラーのトーシェント関数で数えます。',
          ),
          formula: '\\varphi(12)=\\#\\{1,5,7,11\\}=4',
        },
        {
          heading: t('Reverse the question', 'Inverser la question', '逆に探す'),
          body: t(
            'Which other row lengths leave four survivors after removing the multiples of their own prime factors? InverseTotient lists all possibilities. Notice how the spacing changes even though the count stays four.',
            'Quelles longueurs laissent quatre survivants après élimination des multiples de leurs propres facteurs premiers ? InverseTotient en donne la liste. Les intervalles changent alors que le compte reste quatre.',
            '行の長さの素因数を使ってふるいにかけ、4 個残る長さはほかにもあるでしょうか。InverseTotient ですべて求まります。残る数は同じでも間隔が変わります。',
          ),
          formula: '\\varphi(5)=\\varphi(8)=\\varphi(10)=\\varphi(12)=4',
        },
        {
          heading: t('Why never three?', 'Pourquoi jamais trois ?', '3 にならない理由'),
          body: t(
            'For any length n above two, surviving k pairs with n − k. They share the same common divisors with n. A central bead could pair with itself only at n/2, which shares a factor with n. Thus the count is even. Lengths one and two each give one.',
            'Pour n supérieur à deux, chaque survivant k va avec n − k. Ils ont les mêmes diviseurs communs avec n. Le milieu n/2, seul partenaire possible de lui-même, a un facteur commun avec n. Le compte est donc pair. Un et deux donnent chacun un.',
            'n が 2 より大きいとき、残った k は n − k と組になります。n との公約数が同じだからです。自分自身と組になる中央 n/2 は n と公約数を持つので残りません。個数は偶数です。n が 1 と 2 のときは各 1 個です。',
          ),
          formula: '\\varphi(n)\\ne3',
        },
      ],
    },
    {
      id: 'gaps',
      title: t('How far to the next survivor?', 'Quand arrive le suivant ?', '次の数までの距離'),
      references: ['Jacobsthal', 'JacobsthalWitness', 'JacobsthalPrimorial'],
      expression: '{Jacobsthal[30],JacobsthalWitness[30],JacobsthalPrimorial[3]}',
      steps: [
        {
          heading: t('Add one more prime', 'Ajouter un nombre premier', '素数をもう一つ加える'),
          body: t(
            'Use the first three primes, two, three and five. A row of thirty covers a complete period. After thirty steps every divisibility pattern repeats because all three primes divide thirty.',
            'Prenons les trois premiers nombres premiers, deux, trois et cinq. Une rangée de trente couvre une période complète. Tous les motifs se répètent puisque ces trois nombres divisent trente.',
            '最初の三つの素数 2、3、5 を使います。積の 30 はすべての倍数なので、30 個並べると割り切れる位置の模様が一周します。',
          ),
          formula: '2\\cdot3\\cdot5=30',
        },
        {
          heading: t('A long empty stretch', 'Une longue série vide', '長い空白'),
          body: t(
            'After one, all five beads from two through six are crossed out. Seven survives. JacobsthalWitness finds the start of a longest empty run, here two. A window of five can therefore miss every survivor.',
            'Après un, les cinq perles de deux à six sont éliminées. Sept reste. JacobsthalWitness indique le début d’une suite vide maximale, ici deux. Une fenêtre de cinq peut donc manquer tous les survivants.',
            '1 の次は 2 から 6 まで五つ連続で消え、7 が残ります。JacobsthalWitness は空白が最も長い区間の始点、ここでは 2 を返します。連続 5 個では何も残らないことがあります。',
          ),
          formula: '1,\\ \\underbrace{2,3,4,5,6}_{5},\\ 7',
        },
        {
          heading: t('Check the wraparound', 'Vérifier le raccord', '端をつないで確かめる'),
          body: t(
            'Loop back from twenty-nine to one of the next period. The largest distance between consecutive survivors is six, so every six consecutive integers contain a survivor. Jacobsthal gives six. JacobsthalPrimorial gives the same answer when we specify three primes.',
            'De vingt-neuf, revenons au un de la période suivante. L’écart maximal vaut six. Six entiers consécutifs contiennent donc toujours un survivant. Jacobsthal donne six. JacobsthalPrimorial donne le même résultat pour trois nombres premiers.',
            '29 から次の周期の 1 まで戻って調べます。残る数同士の最大間隔は 6。連続する 6 整数には必ず一つ残ります。Jacobsthal は 6、最初の 3 素数を指定する JacobsthalPrimorial でも同じです。',
          ),
          formula: '6,\\ 4,\\ 2,\\ 4,\\ 2,\\ 4,\\ 6,\\ 2',
        },
      ],
    },
  ],
} satisfies Course
