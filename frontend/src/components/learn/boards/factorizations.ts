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
            'Half the first basket removed both pens from the second. Save that trick in a table A with a row per basket and columns for pens and notebooks. Subtracting half the first row leaves (0,4) in the second. Call the resulting upper triangle U. In the lower triangle L, the ½ tells us how to undo the subtraction.',
            'Un demi-panier a éliminé les deux stylos du second. Gardons cette astuce dans un tableau A avec un panier par ligne et une colonne par article. Retrancher la moitié de la première ligne laisse (0,4) sur la seconde. C’est le triangle supérieur U. Le ½ du triangle inférieur L indique comment annuler la soustraction.',
            '最初のかごの半分で次のかごのペン 2 本を消せました。かごを行、ペンとノートを列にした表 A に手順を残します。上の行の半分を引くと下は (0,4)。これが上三角行列 U です。下三角行列 L の ½ が元に戻すために足す量を示します。',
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
          note: t(
            'Here b is the pair of new totals (10,9) and z is the pair after cancellation (10,4). The bottom equation of U gives 4y = 4. Substitute y = 1 into the top equation 4x + 2y = 10.',
            'Ici b contient les nouveaux montants (10,9) et z les valeurs après élimination (10,4). La ligne du bas de U donne 4y = 4. Portons y = 1 dans celle du haut, 4x + 2y = 10.',
            'b は新しい合計 (10,9)、z は消去後の (10,4) です。U の下の行から 4y = 4。y = 1 を上の行の 4x + 2y = 10 に代入します。',
          ),
          formula: 'Lz=b,\\qquad U\\binom{x}{y}=z',
          animated: true,
        },
        {
          heading: t('A triangle and its reflection', 'Un triangle et son reflet', '三角形と鏡像'),
          body: t(
            'Our table has matching 2s across the diagonal. Can one triangle and its reflection reproduce the whole table? Draw arrows (2,0) and (1,2). Their squared lengths are 4 and 5. Multiply matching coordinates and add to get their dot product, 2 × 1 + 0 × 2 = 2. Put the arrows in the rows of C for the Cholesky factorization.',
            'Les deux 2 se répondent de part et d’autre de la diagonale. Un triangle et son reflet suffiraient-ils ? Les flèches (2,0) et (1,2) ont pour longueurs au carré 4 et 5. Multiplions les coordonnées correspondantes puis additionnons. Leur produit scalaire vaut 2 × 1 + 0 × 2 = 2. Les flèches en lignes de C donnent la factorisation de Cholesky.',
            '対角線の両側はどちらも 2 です。三角形とその鏡像で表全体を作れるでしょうか。(2,0) と (1,2) の長さの二乗は 4 と 5。対応する成分を掛けて足すと内積は 2 × 1 + 0 × 2 = 2。この矢印を C の行にするとコレスキー分解が得られます。',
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
            'Cancelling items meant multiplying one whole row by a fraction. What if that multiplier were huge? With first entries 0.001 and 1 we would multiply the first row by a thousand, amplifying rounding. Swap the rows first and the multiplier is only 0.001. Choosing the starting entry is called pivoting.',
            'Pour éliminer un article, on a multiplié une ligne par une fraction. Et si le facteur était énorme ? Avec 0,001 puis 1 en tête des lignes, on multiplierait la première par mille, amplifiant les arrondis. Échangeons les lignes et le facteur tombe à 0,001. C’est le choix du pivot.',
            '品物を消すには行全体を何倍かしました。その倍率がとても大きいとどうなるでしょう。先頭が 0.001 と 1 なら上を千倍し、丸め誤差も拡大します。先に行を入れ替えれば倍率は 0.001。この先頭の数を選ぶことがピボット選択です。',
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
            'Even a good pivot cannot separate two almost identical orders reliably. A shop selling by weight records x + y = 2 and x + 1.001y = 2.001. Subtract the first total from the second. The extra 0.001 unit of the second item costs 0.001, so y = 1 and x = 1.',
            'Même avec un bon pivot, deux commandes presque identiques rendent les prix sensibles aux mesures. Une boutique au poids note x + y = 2 et x + 1,001y = 2,001. Soustrayons les montants. Le millième d’unité supplémentaire du deuxième article coûte 0,001. On trouve y = 1 et x = 1.',
            'ピボットをうまく選んでも、注文がほぼ同じだと測定のずれに敏感です。量り売りの店で x + y = 2 と x + 1.001y = 2.001 を記録しました。差をとると 2 品目を 0.001 だけ追加した代金は 0.001。よって y = 1、x = 1 です。',
          ),
          note: t(
            'The diagram magnifies the difference between the totals on the vertical axis. Read across to the sloping line, then down to find y.',
            'Le graphique agrandit la différence des montants sur l’axe vertical. Allons jusqu’à la droite inclinée puis descendons pour lire y.',
            '図の縦軸では合計の差を拡大しています。横にたどって斜線に当たったところから下に降りると y が読めます。',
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
