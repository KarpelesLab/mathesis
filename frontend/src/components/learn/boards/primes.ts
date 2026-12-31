import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'primes',
  title: t('Prime numbers', 'Les nombres premiers', '素数'),
  subtitle: t(
    'Which numbers up to 49 are prime? And why is there always another prime?',
    'Comment reconnaître les nombres premiers jusqu’à 49, et pourquoi en reste-t-il toujours à découvrir ?',
    '49 までの素数をどう見分けるのでしょう。素数がどこまでも続くのはなぜでしょうか。',
  ),
  lessons: [
    {
      id: 'sieve',
      title: t('Cross out the multiples', 'Barrer les multiples', '倍数を消していく'),
      references: ['PrimeQ', 'NextPrime'],
      expression: '{PrimeQ[1],PrimeQ[2],PrimeQ[49],NextPrime[43]}',
      steps: [
        {
          heading: t('Jump in twos', 'Avancer de deux en deux', '2 ずつ進む'),
          body: t(
            'A prime number has exactly two positive divisors, 1 and itself. That rules out 1. Keep 2, the first prime. Now jump by twos. Every landing from 4 onward has an extra divisor, 2, so cross it out.',
            'Un nombre premier a exactement deux diviseurs positifs, 1 et lui-même. Cela exclut 1. Gardons 2, le premier nombre premier. Avançons de deux en deux. À partir de 4, chaque case atteinte a un diviseur de plus, 2. Barrons-la.',
            '素数とは正の約数が 1 と自分自身の二つだけの数です。約数が一つしかない 1 は除き、最初の素数 2 を残します。そこから 2 ずつ進むと、4 以降の数には 2 という別の約数があります。これらを消しましょう。',
          ),
          note: t(
            'A divisor is a group size that leaves nothing over. Six can be grouped in twos. Five leaves one spare when grouped in twos.',
            'Un diviseur est une taille de groupe qui ne laisse aucun reste. Six objets se rangent par deux. Avec cinq il en reste un.',
            '約数は余りなく分けられる組の大きさです。6 個なら 2 個ずつに分けられますが、5 個なら 1 個余ります。',
          ),
          formula: '2\\cdot2=4,\\quad 2\\cdot3=6,\\quad\\ldots',
          animated: true,
        },
        {
          heading: t('Change the stride', 'Changer de pas', '歩幅を変える'),
          body: t(
            'The first untouched number after 2 is 3. Keep it. Its next multiple, 6, already has a mark from 2. The first new mark lands on 9. The two rhythms meet again every six steps.',
            'Après 2, le premier nombre intact est 3. Gardons-le. Son multiple suivant, 6, est déjà barré grâce à 2. La première nouvelle marque tombe sur 9. Les deux rythmes se rejoignent toutes les six cases.',
            '2 の次に残る数は 3。これも残します。次の倍数 6 は 2 のときに消えています。初めて新しく消すのは 9。二つの歩幅は 6 ごとに重なります。',
          ),
          formula: '3\\cdot2=6,\\qquad 3\\cdot3=9',
          animated: true,
        },
        {
          heading: t('The last square', 'Le dernier carré', '最後の平方数'),
          body: t(
            'The next survivors are 5 and 7. The first new mark from 5 is 25. A stride of 7 adds just one mark, on 49. The fifteen glowing numbers are all the primes up to 49. Why can the sieve stop here?',
            'Viennent ensuite 5 et 7. La première nouvelle marque pour 5 est 25. Un pas de 7 n’ajoute qu’une marque, sur 49. Les quinze cases lumineuses sont les nombres premiers jusqu’à 49. Pourquoi arrêter le crible ici ?',
            '次に残るのは 5 と 7 です。5 で初めて消えるのは 25。7 で新たに消えるのは 49 だけです。光る 15 個が 49 までの素数すべて。このふるいはなぜここで止められるのでしょう。',
          ),
          formula: '5^2=25,\\qquad 7^2=49',
          animated: true,
        },
      ],
    },
    {
      id: 'square',
      title: t('Where the search ends', 'Où s’arrêter ?', 'どこまで調べればよい？'),
      references: ['IntegerRoot', 'Mod', 'PrimeQ', 'ProvePrime'],
      expression: '{IntegerRoot[47],Mod[47,2],Mod[47,3],Mod[47,5],ProvePrime[47]}',
      steps: [
        {
          heading: t('A mirrored table', 'Une table en miroir', '鏡のような表'),
          body: t(
            'The sieve crossed out multiples of 2, 3, 5 and 7. Could it have missed a product below 50? Make a multiplication table starting at 2. Every number in it is composite, meaning it splits into two factors greater than 1. The two ways to make 35 sit on opposite sides of the diagonal of squares.',
            'Le crible a barré les multiples de 2, 3, 5 et 7. Un produit inférieur à 50 a-t-il pu lui échapper ? Dressons la table de multiplication à partir de 2. Chaque nombre de cette table est composé, donc produit de deux facteurs supérieurs à 1. Les deux façons d’obtenir 35 encadrent la diagonale des carrés.',
            'ふるいで 2、3、5、7 の倍数を消しました。50 未満の積を見落としていないでしょうか。2 から始まる掛け算表を作ります。表の中の数はすべて 1 より大きい二つの数の積、つまり合成数です。35 が現れる二つの場所は、平方数が並ぶ対角線を挟んで向かい合います。',
          ),
          formula: '5\\cdot7=7\\cdot5',
          animated: true,
        },
        {
          heading: t('The smaller factor', 'Le plus petit facteur', '小さい方の因数'),
          body: t(
            'Move along that diagonal. At 7 × 7 we reach 49. If both factors were larger than 7, even the smallest possible product would be 8 × 8. So every composite through 49 has a factor at most 7, and that factor has a prime divisor among 2, 3, 5 and 7.',
            'Suivons la diagonale jusqu’à 7 × 7, soit 49. Si les deux facteurs dépassaient 7, le plus petit produit serait 8 × 8. Tout nombre composé jusqu’à 49 a donc un facteur au plus égal à 7. Ce facteur a pour diviseur premier 2, 3, 5 ou 7.',
            '対角線をたどると 7 × 7 で 49 です。両方の因数が 7 より大きければ、最小でも 8 × 8。つまり 49 以下の合成数には必ず 7 以下の因数があり、その素因数は 2、3、5、7 のどれかです。',
          ),
          formula: 'a\\le b,\\quad ab=n\\ \\Longrightarrow\\ a\\le\\sqrt n',
        },
        {
          heading: t('A proof for 47', 'Une preuve pour 47', '47 が素数である証明'),
          body: t(
            'For 47 the bound is even tighter. Its square root lies between 6 and 7. Group 47 dots in twos, threes and fives. Each row leaves a remainder. These are all possible prime divisors up to the bound, so 47 is prime.',
            'Pour 47, la borne est plus basse. Sa racine carrée est entre 6 et 7. Groupons 47 points par deux, trois puis cinq. Il reste toujours des points. Tous les diviseurs premiers possibles jusqu’à la borne ont été écartés. Donc 47 est premier.',
            '47 の平方根は 6 と 7 の間です。47 個の点を 2 個、3 個、5 個ずつに分けると、どの列にも余りが出ます。上限以下の素数をすべて調べたので、47 は素数だと証明できました。',
          ),
          formula: '6^2<47<7^2',
          note: t(
            'PrimeQ performs a probable-prime test. ProvePrime verifies a certificate and reports an error if the proof remains unresolved.',
            'PrimeQ teste si un nombre est probablement premier. ProvePrime vérifie un certificat et signale une erreur si la preuve reste indécise.',
            'PrimeQ は確率的素数判定を行います。ProvePrime は証明書を検証し、結論が出ない場合はエラーを返します。',
          ),
        },
      ],
    },
    {
      id: 'euclid',
      title: t('Beyond any finite list', 'Au-delà de toute liste finie', '有限のリストの先へ'),
      references: ['Mod', 'ProvePrime'],
      expression: '{Mod[211,7],ProvePrime[211],ProvePrime[30031],59*509}',
      steps: [
        {
          heading: t('Build a common multiple', 'Construire un multiple commun', '共通の倍数を作る'),
          body: t(
            'Testing small factors can settle whether one number such as 47 is prime. Could a large enough sieve settle the question for every prime by reaching the last one? Start with any proposed list. For 2, 3, 5 and 7 the product is 210, divisible by every number on that list.',
            'Essayer les petits facteurs suffit pour décider si un nombre comme 47 est premier. Un crible assez grand finirait-il par atteindre le dernier nombre premier ? Partons d’une liste quelconque. Pour 2, 3, 5 et 7, le produit vaut 210, divisible par chacun des nombres de la liste.',
            '47 のような一つの数が素数かどうかは、小さな因数を調べれば分かります。十分大きなふるいなら最後の素数にたどり着けるでしょうか。候補の一覧を一つ選びます。2、3、5、7 を掛けた 210 は、一覧のどの数でも割り切れます。',
          ),
          formula: 'P=2\\cdot3\\cdot5\\cdot7=210',
        },
        {
          heading: t('One dot too many', 'Un point de trop', '点を一つ足す'),
          body: t(
            'Add one dot. Every row now has exactly one dot left over. None of our listed primes divides 211. This time 211 itself is prime. What if adding one gives a composite instead?',
            'Ajoutons un point. Chaque ligne laisse exactement un point isolé. Aucun premier de la liste ne divise 211. Cette fois, 211 est lui-même premier. Et si on obtenait un nombre composé ?',
            '点を一つ足すと、どの列でも一つだけ余ります。リストのどの素数も 211 を割り切れません。今回は 211 自身が素数でした。もし合成数になったらどうでしょう。',
          ),
          formula: 'P+1\\equiv1\\pmod p\\quad(p\\mid P)',
          animated: true,
        },
        {
          heading: t('There is always a new prime', 'Toujours un autre nombre premier', '新しい素数が必ずある'),
          body: t(
            'Include 11 and 13 and repeat. Now the result splits into 59 × 509. Both lie outside the list. In general P + 1 is bigger than 1, so it has a prime divisor. Every listed prime leaves remainder 1. Any finite list must therefore miss a prime. This is Euclid’s argument.',
            'Ajoutons 11 et 13 et recommençons. Le résultat vaut 59 × 509, tous deux absents de la liste. En général, P + 1 dépasse 1 et admet donc un diviseur premier. Chaque premier de la liste laisse un reste de 1. Il manque donc un premier à toute liste finie. C’est l’argument d’Euclide.',
            '11 と 13 を加えて繰り返すと、今度は 59 × 509 に分かれ、どちらもリストにありません。一般に P + 1 は 1 より大きいので素因数を持ちます。リスト中の素数ではすべて 1 余るため、どんな有限のリストにも載っていない素数があるのです。これがユークリッドの議論です。',
          ),
          formula: '30030+1=59\\cdot509',
        },
      ],
    },
  ],
} satisfies Course
