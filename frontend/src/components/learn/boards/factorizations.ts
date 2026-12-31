import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'factorizations',
  title: t('Two receipts, two prices', 'Deux tickets, deux prix', 'レシート 2 枚で値段が分かる'),
  subtitle: t(
    'Cancel matching items, reuse the calculation and see how a tiny error can move both answers.',
    'Éliminez les articles en commun, réutilisez le calcul et suivez l’effet d’un minuscule écart sur les deux prix.',
    '共通の品物を消して計算を再利用し、小さな誤差が二つの答えをどう変えるか見てみます。',
  ),
  lessons: [
    {
      id: 'receipts',
      title: t('What did one pen cost?', 'Combien coûtait un stylo ?', 'ペン 1 本はいくら？'),
      references: ['LinearSolve'],
      expression: 'LinearSolve[{{4,2},{2,5}},{8,12}]',
      steps: [
        {
          heading: t('Two totals', 'Deux totaux', '二つの合計'),
          body: t(
            'The shop has lost its price tags. Four pens and two notebooks cost 8 coins. Two pens and five notebooks cost 12. Let x and y stand for the prices of a pen and a notebook.',
            'Le magasin a perdu ses étiquettes. Quatre stylos et deux carnets coûtent 8 pièces. Deux stylos et cinq carnets en coûtent 12. Appelons x le prix d’un stylo et y celui d’un carnet.',
            '店の値札がなくなりました。ペン 4 本とノート 2 冊で硬貨 8 枚、ペン 2 本とノート 5 冊で 12 枚。ペン 1 本の値段を x、ノート 1 冊を y とします。',
          ),
          formula: '\\begin{aligned}4x+2y&=8\\\\2x+5y&=12\\end{aligned}',
        },
        {
          heading: t('Make the pens match', 'Aligner les stylos', 'ペンの数をそろえる'),
          body: t(
            'Split the first basket into equal halves. One half has two pens and one notebook for 4 coins. Remove that exact bundle from the second basket and subtract its cost.',
            'Partagez le premier panier en deux. Une moitié contient deux stylos et un carnet pour 4 pièces. Retirez ce lot du deuxième panier et déduisez son prix.',
            '最初のかごを半分にすると、ペン 2 本とノート 1 冊で 4 枚です。二つ目のかごから同じ組み合わせを取り除き、代金からも 4 枚を引きます。',
          ),
          formula: '(2x+5y)-(2x+y)=12-4',
          animated: true,
        },
        {
          heading: t('Read backwards', 'Remonter le calcul', '逆にたどる'),
          body: t(
            'Four notebooks remain for 8 coins, so each costs 2. On the first receipt the two notebooks account for 4 coins. That leaves 4 coins for four pens. We solved for y first, then used it to find x.',
            'Les quatre carnets restants valent 8 pièces, soit 2 chacun. Sur le premier ticket, deux carnets coûtent donc 4 pièces. Il reste 4 pièces pour quatre stylos. On a trouvé y puis on en a déduit x.',
            '残りはノート 4 冊で 8 枚だから 1 冊は 2 枚。最初のレシートでノート 2 冊分の 4 枚を引くと、ペン 4 本で 4 枚です。先に y を求めてから x に戻りました。',
          ),
          formula: '4y=8\\implies y=2,\\quad x=(8-2y)/4=1',
        },
      ],
    },
    {
      id: 'triangles',
      title: t('Save the cancellation', 'Garder la recette du calcul', '消去の手順を保存する'),
      references: ['Dot', 'Transpose', 'LinearSolve'],
      expression:
        '{Dot[{{1,0},{1/2,1}},{{4,2},{0,4}}],Dot[{{2,0},{1,2}},Transpose[{{2,0},{1,2}}]],LinearSolve[{{4,2},{2,5}},{10,9}]}',
      steps: [
        {
          heading: t('A triangle of numbers', 'Un triangle de nombres', '数の三角形'),
          body: t(
            'Write the item counts in a square A. Subtracting half the first row from the second leaves a zero in the lower left. Call this new upper triangle U. A lower triangle L remembers the half we must add back to recover A.',
            'Rangeons les quantités dans un carré A. Soustraire la moitié de la première ligne à la seconde crée un zéro en bas à gauche. Appelons U ce triangle supérieur. Le triangle inférieur L conserve le demi à rajouter pour retrouver A.',
            '品物の数を正方形 A に並べます。下の行から上の半分を引くと左下が 0 になります。これが上三角行列 U。下三角行列 L は A に戻すために足す係数 ½ を覚えています。',
          ),
          formula:
            'A=\\underbrace{\\begin{pmatrix}1&0\\\\1/2&1\\end{pmatrix}}_L\\underbrace{\\begin{pmatrix}4&2\\\\0&4\\end{pmatrix}}_U',
        },
        {
          heading: t('New prices, same baskets', 'Nouveaux prix, mêmes paniers', '同じかごで値段が変わる'),
          body: t(
            'Tomorrow the same baskets cost 10 and 9. Replay the stored half on the totals. The second becomes 9 − 5 = 4. Now work backwards through U to get y = 1 and x = 2. One factorization serves many price changes.',
            'Demain les mêmes paniers coûtent 10 et 9. Réutilisons le demi sur les montants. Le second devient 9 − 5 = 4. Remontons U pour obtenir y = 1 puis x = 2. Une seule factorisation sert pour plusieurs tarifs.',
            '明日は同じかごが 10 枚と 9 枚になります。保存した ½ を合計に使うと下の行は 9 − 5 = 4。U を逆にたどれば y = 1、x = 2。同じ分解で何度でも値段を調べられます。',
          ),
          formula: 'Lz=b,\\qquad U\\binom{x}{y}=z',
          animated: true,
        },
        {
          heading: t('A triangle and its reflection', 'Un triangle et son reflet', '三角形と鏡像'),
          body: t(
            'Our counts have a second pattern. Draw arrows (2,0) and (1,2). Their squared lengths are 4 and 5. Their dot product is 2, the matching entries across the diagonal. Putting these arrows in the rows of C gives the Cholesky factorization.',
            'Nos quantités cachent un autre motif. Traçons les flèches (2,0) et (1,2). Leurs longueurs au carré valent 4 et 5. Leur produit scalaire vaut 2, de part et d’autre de la diagonale. En rangeant ces flèches dans les lignes de C, on obtient la factorisation de Cholesky.',
            '個数の表には別の規則もあります。矢印 (2,0) と (1,2) の長さの二乗は 4 と 5。内積は 2 で、表の対角線の両側と一致します。2 本を行に並べた C がコレスキー分解を与えます。',
          ),
          formula: 'A=CC^\\mathsf{T},\\qquad C=\\begin{pmatrix}2&0\\\\1&2\\end{pmatrix}',
          note: t(
            'This works for symmetric positive definite matrices. Every nonzero combination of our independent arrows has positive squared length. In puremp, cholesky uses this structure.',
            'Cela marche pour les matrices symétriques définies positives. Toute combinaison non triviale de ces flèches indépendantes a une longueur au carré positive. La fonction cholesky de puremp exploite cette propriété.',
            '対称正定値行列で使えます。独立な矢印の係数を両方とも 0 にしない限り、合成した長さの二乗は正です。puremp の cholesky はこの性質を利用します。',
          ),
        },
      ],
    },
    {
      id: 'stability',
      title: t('How trustworthy are the prices?', 'Peut-on se fier aux prix ?', '値段はどこまで信頼できる？'),
      references: ['LinearSolve', 'Det'],
      expression:
        '{Det[{{1,1},{1,1001/1000}}],LinearSolve[{{1,1},{1,1001/1000}},{2,2001/1000}],LinearSolve[{{1,1},{1,1001/1000}},{2,2002/1000}]}',
      steps: [
        {
          animated: true,
          heading: t('Start with the larger entry', 'Privilégier la grande valeur', '大きい係数から始める'),
          body: t(
            'Suppose the first row starts with 0.001 and the next with 1. To cancel the 1 we would magnify the first row a thousand times, amplifying any rounding. Swap whole rows first. Now the multiplier is only 0.001. This choice of starting entry is called pivoting.',
            'Imaginons une ligne commençant par 0,001 et une autre par 1. Pour éliminer le 1, il faudrait multiplier la première par mille, amplifiant les arrondis. Échangeons les lignes entières. Le multiplicateur tombe à 0,001. C’est le choix du pivot.',
            '上の行の先頭が 0.001、下が 1 だとします。1 を消すには上を千倍し、丸め誤差まで大きくしてしまいます。先に行全体を交換すれば倍率は 0.001 です。この先頭の数を選ぶ操作がピボット選択です。',
          ),
          formula: 'PA=LU',
          note: t(
            'The permutation P in puremp’s lu records row swaps. Move the corresponding totals too.',
            'La permutation P de la fonction lu de puremp garde la trace des échanges. Les totaux suivent leur ligne.',
            'puremp の lu は交換した行を置換 P として記録します。合計も一緒に交換します。',
          ),
        },
        {
          heading: t('Nearly identical orders', 'Deux commandes presque identiques', 'ほぼ同じ注文'),
          body: t(
            'A shop selling by weight measures x + y = 2 and x + 1.001y = 2.001. Subtract. The extra thousandth of y costs a thousandth, so y = 1. The board enlarges the gap between the lines by showing the second total minus the first.',
            'Une boutique vend au poids et mesure x + y = 2 et x + 1,001y = 2,001. Soustrayons. Le millième de y coûte un millième, donc y = 1. Le dessin agrandit l’écart en montrant la différence des deux montants.',
            '量り売りで x + y = 2、x + 1.001y = 2.001 と測りました。差を取ると y の千分の一が 0.001 なので y = 1。図では二つの合計の差を拡大して示します。',
          ),
          formula: '0.001y=0.001',
        },
        {
          heading: t(
            'A small change moves the answer',
            'Un petit écart déplace la solution',
            '小さな差で答えが動く',
          ),
          body: t(
            'Raise the second total by just 0.001. The price y doubles and x falls to zero. The original answer still misses the new totals by only 0.001. A tiny mismatch, called a residual, can coexist with a large price error when the orders are so similar.',
            'Ajoutons seulement 0,001 au second total. Le prix y double et x tombe à zéro. L’ancienne réponse ne manque pourtant les nouveaux montants que de 0,001. Un écart aussi faible, le résidu, peut masquer une grande erreur de prix pour des commandes si proches.',
            '二つ目の合計を 0.001 だけ増やすと y は 2 倍、x は 0 に変わります。古い値で計算した合計との差、つまり残差はわずか 0.001。注文が似すぎていると、残差が小さくても値段の誤差は大きくなります。',
          ),
          formula: '\\Delta y=\\Delta b_2/0.001=1',
          animated: true,
          note: t(
            'This is sensitivity in the data. A condition number measures worst-case amplification. Pivoting helps control rounding during the calculation. Even exact arithmetic gives the two different results here.',
            'C’est la sensibilité aux données. Le conditionnement mesure l’amplification dans le pire cas. Le pivot limite les arrondis pendant le calcul. Même en calcul exact on obtient ici deux résultats différents.',
            'これは入力データへの感度です。条件数は最悪の場合の誤差の増幅を測ります。ピボット選択で計算中の丸め誤差を抑えても、ここでは厳密計算でさえ二つの答えになります。',
          ),
        },
      ],
    },
  ],
} satisfies Course
