import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'pixels',
  title: t('Can a picture travel lighter?', 'Peut-on alléger une image ?', '画像をもっと軽くできる？'),
  subtitle: t(
    'Send a tiny picture of a glowing window with fewer numbers. Decide which details are worth keeping.',
    'Transmettez une petite fenêtre lumineuse avec moins de nombres. Quels détails faut-il garder ?',
    '光る窓の小さな絵を少ない数で送ります。残す価値がある細部はどれでしょう。',
  ),
  applicationOf: ['linear', 'matrices', 'sparse'],
  lessons: [
    {
      id: 'light',
      title: t('Make a wall glow', 'Éclairer un mur', '壁を照らす'),
      references: ['Dot'],
      expression: 'Dot[{{1},{2},{3},{4},{4},{3}},{{1,2,3,4,4,3,2,1}}]',
      steps: [
        {
          heading: t('A tiny screen', 'Un écran miniature', '小さな画面'),
          body: t(
            'Imagine a sign made of eight lamps across and six down. Each lamp needs a brightness setting. Sending one number per lamp takes 48 numbers for one picture.',
            'Imaginons une enseigne de huit lampes de large sur six de haut. Chacune a son niveau de luminosité. Il faut envoyer 48 nombres pour une image.',
            '横 8 個、縦 6 個のランプでできた看板を想像します。一つずつ明るさを送ると、一枚の絵に 48 個の数が必要です。',
          ),
          formula: '8\\times6=48',
        },
        {
          heading: t('Find a repeated pattern', 'Repérer un motif répété', '繰り返しを探す'),
          body: t(
            'The top row grows brighter toward the middle. The second has the same shape, twice as bright. The third is three times as bright. One row can describe all the others if we also send how strongly to light each one.',
            'La première ligne s’éclaire au centre. La deuxième reprend le motif deux fois plus fort, la troisième trois fois. Une seule ligne suffit si on précise de combien multiplier sa lumière pour chaque rangée.',
            '一番上の列は中央ほど明るく、次の列は同じ形で明るさが 2 倍、その下は 3 倍です。元の一列と、各段で何倍に光らせるかを送ればよさそうです。',
          ),
          formula: '1,\\ 2,\\ 3,\\ 4,\\ 4,\\ 3,\\ 2,\\ 1',
          animated: true,
        },
        {
          heading: t('Rebuild any lamp', 'Retrouver chaque lumière', '好きなランプを復元する'),
          body: t(
            'Read the third row’s multiplier, 3. The fourth column says 4. Their crossing gets 12. Send eight column numbers and six row numbers and the receiver can rebuild the whole picture.',
            'Le multiplicateur de la troisième rangée vaut 3. La quatrième colonne indique 4. Au croisement on obtient 12. Huit nombres de colonnes et six de lignes reconstruisent l’image.',
            '上から三段目の倍率は 3。左から四番目は 4。交点の明るさは 12 です。横 8 個と縦 6 個の数を送れば、受け手は全ての明るさを再現できます。',
          ),
          formula: '3\\times4=12,\\quad 8+6=14',
        },
      ],
    },
    {
      id: 'window',
      title: t('Switch on a window', 'Allumer une fenêtre', '窓を光らせる'),
      references: ['MatrixRank', 'Dot'],
      expression: 'MatrixRank[{{1,2,3,4},{2,4,6,8},{3,6,9,14}}]',
      steps: [
        {
          heading: t('One row is no longer enough', 'Une ligne ne suffit plus', '一列では足りない'),
          body: t(
            'Turn up just four lamps in the middle to make a bright window. Increasing the whole third row would brighten its edges too. The old trick needs another layer.',
            'Éclairons quatre lampes centrales pour former une fenêtre. Augmenter toute la troisième rangée changerait aussi les bords. Il faut une couche de plus.',
            '中央の 4 個だけ明るくし、窓を描きます。三段目全体を強くすると端まで明るくなります。もう一枚、別の光の層が要ります。',
          ),
        },
        {
          heading: t('A stencil for extra light', 'Un pochoir de lumière', '光の型紙'),
          body: t(
            'On a fresh layer, choose only rows three and four. Choose only the two middle columns. Put two extra units of brightness where both selections meet. Everywhere else gets zero.',
            'Sur une nouvelle couche, retenons les lignes trois et quatre et les deux colonnes centrales. Ajoutons deux unités là où les sélections se croisent. Ailleurs, ajoutons zéro.',
            '別の層で上から 3、4 段目と中央の二列を選びます。両方に当たるところだけ明るさを 2 足し、ほかは 0 にします。',
          ),
          formula: '1\\times2=2,\\quad 0\\times2=0',
          animated: true,
        },
        {
          heading: t('Stack the light', 'Superposer les lumières', '光を重ねる'),
          body: t(
            'Add the two layers lamp by lamp. The highlighted lamp now reads 14. The least number of row-and-column layers needed is called the rank. Our picture has rank two. The notebook checks its upper-left patch.',
            'Additionnez les deux couches lampe par lampe. La case repérée vaut maintenant 14. Le nombre minimal de telles couches est le rang. Ici il vaut deux. Le carnet vérifie le coin supérieur gauche.',
            'ランプごとに二枚の光を足します。印の場所は 14。必要な縦横の層の最小枚数を階数と呼びます。この絵の階数は 2 です。ノートで左上の部分を確かめます。',
          ),
          note: t(
            'The window changes the middle of a row while its edges stay fixed. The rows are no longer multiples of one pattern. One layer fails and two work, so two is the minimum.',
            'La fenêtre modifie le milieu d’une ligne sans changer ses bords. Les lignes ne sont plus des multiples d’un seul motif. Une couche ne suffit plus et deux suffisent. Le minimum est donc deux.',
            '窓で行の中央だけが明るくなり、両端は変わりません。どの行も同じ模様の何倍かで作ることはもうできません。1 層では足りず、2 層で作れるので、最小は 2 層です。',
          ),
          formula: '12+2=14,\\quad 2\\times14=28',
        },
      ],
    },
    {
      id: 'detail',
      title: t('Keep or lose the glint?', 'Garder le reflet ?', '小さな輝きを残す？'),
      references: ['MatrixRank', 'SingularValueDecomposition'],
      expression: '{MatrixRank[{{1,4,2},{2,8,2},{3,14,3}}],SingularValueDecomposition[{{1,4,2},{2,8,2},{3,14,3}}]}',
      steps: [
        {
          heading: t('One extra light', 'Une petite lumière en plus', '明かりを一つ追加'),
          body: t(
            'A tiny glint appears in the top right corner. A third layer can select that one lamp and add one. Now the picture takes 42 numbers instead of 48, assuming every number costs the same to send.',
            'Un petit reflet apparaît en haut à droite. Une troisième couche choisit cette lampe et ajoute un. L’image prend maintenant 42 nombres au lieu de 48, si chaque nombre coûte autant à envoyer.',
            '右上に小さな輝きが一つ。三枚目でそのランプだけを選んで 1 足せます。一つの数を送る費用が同じなら、48 個の代わりに 42 個で済みます。',
          ),
          formula: '3(8+6)=42',
          animated: true,
        },
        {
          heading: t('A budget of 28 numbers', 'Un budget de 28 nombres', '28 個しか送れないなら'),
          body: t(
            'Only two layers fit. Drop the glint and 47 lamps are exactly right. The remaining lamp is one unit too dim. Losing this detail may be a good trade for a decorative sign.',
            'Seules deux couches tiennent. Ôtons le reflet. 47 lampes sont exactes et la dernière manque d’une unité. Cette perte peut être acceptable pour une enseigne décorative.',
            '二枚分しか送りません。輝きを省けば 47 個は正しく、残り一個も明るさが 1 足りないだけ。飾りの看板なら許せるかもしれません。',
          ),
          formula: '48-1=47',
        },
        {
          heading: t(
            'How can a computer choose?',
            'Comment laisser choisir la machine ?',
            'コンピューターはどう選ぶ？',
          ),
          body: t(
            'Missing one lamp by a whole unit is one way to spend our error budget. What if we spread tiny errors across several lamps? A method called SVD finds its own layers and orders them by strength. Keeping the strongest two minimizes the sum of squared brightness errors among two-layer pictures. Blue shows where the result differs from the original. Brighter blue means a bigger error. The notebook tries SVD on a small sample.',
            'On accepte une erreur d’une unité sur une lampe. Et si on répartissait de minuscules erreurs sur plusieurs lampes ? Une méthode appelée SVD trouve ses propres couches et les classe par importance. Garder les deux premières minimise la somme des carrés des erreurs de luminosité pour deux couches. Plus le bleu est vif, plus l’écart à l’original est grand. Le carnet essaie un petit exemple.',
            '1 個のランプで明るさが 1 ずれました。いくつかのランプにほんの少しずつずれを分けたら、どうなるでしょうか。特異値分解（SVD）は層を見つけて強い順に並べます。強い二枚を残すと、二枚で作れる絵の中で明るさの誤差の二乗和が最小になります。青が明るいほど元の画像との差が大きい所です。ノートでは小さな例で試します。',
          ),
        },
      ],
    },
  ],
} satisfies Course
