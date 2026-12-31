import { text as t, type Course } from '../../../courseTypes'
const matrix = '{{0,1,1,1,1},{1,0,0,0,0},{1,0,0,0,0},{1,0,0,0,0},{1,0,0,0,0}}'
const fromA = '{{1},{0},{0},{0},{0}}'
const fromB = '{{0},{1},{0},{0},{0}}'
export default {
  id: 'sparse',
  title: t('When do zeros matter?', 'Quand les zéros comptent-ils ?', 'ゼロを省くと何が変わる？'),
  subtitle: t(
    'Turn a railway map into a sparse matrix, count journeys and watch the empty cells fill up.',
    'Transformez un réseau ferré en matrice creuse, comptez les trajets et voyez les cases vides se remplir.',
    '鉄道路線図を疎行列に変え、経路を数えると空欄が埋まっていく様子を見ます。',
  ),
  lessons: [
    {
      id: 'entries',
      title: t('A map in a grid', 'Une carte dans une grille', '路線図を表にする'),
      references: ['SparseEntries', 'FromSparseEntries'],
      expression: `SparseEntries[${matrix}]`,
      steps: [
        {
          heading: t('One central station', 'Une gare centrale', '中央駅が一つ'),
          body: t(
            'Four local stations connect to a central station A. A train can travel each track in either direction. In one hop from B the only possible arrival is A. From A there are four choices.',
            'Quatre gares locales sont reliées à la gare centrale A. On peut prendre chaque voie dans les deux sens. Depuis B, un seul trajet direct mène à A. Depuis A, on a quatre choix.',
            '四つの駅が中央駅 A と結ばれ、各線は両方向に走れます。B から 1 区間で行けるのは A だけ。A からは四つの選択肢があります。',
          ),
          animated: true,
        },
        {
          heading: t('Depart down a column', 'Lire les départs par colonne', '出発駅を列で選ぶ'),
          body: t(
            'Give each departure station a column and each arrival station a row. Write one if a single hop connects them. The column under A has four ones. The column under B has only one, in row A. No trains stay in place, so the diagonal is zero.',
            'Attribuons une colonne à chaque gare de départ et une ligne à chaque arrivée. Inscrivons un pour une liaison directe. La colonne A contient quatre uns. La colonne B n’en a qu’un, sur la ligne A. Aucun train ne reste sur place, la diagonale est nulle.',
            '出発駅を列、到着駅を行にして、直通なら 1 を書きます。列 A には 1 が四つ。列 B には行 A の 1 だけです。同じ駅にとどまる移動はないので、対角線はすべて 0 です。',
          ),
          formula: 'M_{\\text{A},\\text{B}}=1,\\quad M_{\\text{B},\\text{B}}=0',
        },
        {
          heading: t('Keep just the connections', 'Garder les liaisons', 'つながりだけを残す'),
          body: t(
            'The grid is a matrix. When most entries are zero we call it sparse. Keep the shape and record each nonzero as a row number, column number and value. With A numbered 1 and B numbered 2, the trip from B to A becomes the triple (1, 2, 1).',
            'La grille est une matrice. Elle est dite creuse quand elle contient surtout des zéros. Gardons sa taille et inscrivons pour chaque case non nulle le numéro de ligne, le numéro de colonne et la valeur. Si A vaut 1 et B vaut 2, le trajet de B à A donne le triplet (1, 2, 1).',
            'この表を行列と呼びます。ほとんどが 0 なら疎行列です。表の大きさと、0 でない各マスの行番号、列番号、値だけを残します。A を 1 番、B を 2 番とすると、B から A への移動は (1, 2, 1) です。',
          ),
          formula: '5\\times5=25,\\quad4\\times2=8',
        },
      ],
    },
    {
      id: 'routes',
      title: t('Counting journeys', 'Compter les trajets', '経路を数える'),
      references: ['Dot', 'SparseEntries'],
      expression: `{Dot[${matrix},${fromA}],Dot[${matrix},Dot[${matrix},${fromA}]]}`,
      steps: [
        {
          heading: t('Start a journey at A', 'Partir de A', 'A 駅から出発'),
          body: t(
            'Place a counter at A. The five numbers alongside the map record how many journeys currently end at each station. Before taking a train, the empty journey at A counts once. Our column of counts is a vector.',
            'Plaçons un jeton en A. Les cinq nombres indiquent combien de trajets finissent à chaque gare. Avant de monter dans un train, le trajet sans déplacement en A compte une fois. La colonne de ces nombres est un vecteur.',
            'A にコマを置きます。路線図の横の五つの数は、今それぞれの駅で終わる経路の数。乗る前は A から動かない経路が一つあります。数を並べたこの列がベクトルです。',
          ),
          note: t(
            'The counts run from A to E. The superscript T asks us to turn the written row into a column. The subscript 0 counts hops so far.',
            'Les nombres vont de A à E. Le T en haut demande de transformer la ligne écrite en colonne. L’indice 0 compte les trajets élémentaires déjà effectués.',
            '数は A から E の順です。右上の T は横に書いた数を縦に並べる転置を、右下の 0 はこれまでに進んだ区間の数を表します。',
          ),
          formula: 'v_0=(1,0,0,0,0)^{\\mathsf T}',
        },
        {
          heading: t('Copy at each fork', 'Copier à chaque embranchement', '分岐で複製する'),
          body: t(
            'Extend each journey along every available track. We count possible journeys, so the counter at A sends a copy to each neighbour. Multiplying the matrix by the vector performs exactly this step. At each arrival, add the counts from its departure neighbours.',
            'Prolongeons chaque trajet par chaque voie possible. On compte les trajets possibles. Le jeton en A envoie donc une copie à chaque voisin. Multiplier la matrice par le vecteur réalise cette étape. À chaque arrivée, on additionne les comptes des gares voisines.',
            '経路を可能なすべての線に沿って 1 区間延ばします。数えているのは経路なので、A のコマのコピーを隣の各駅に送ります。これが行列とベクトルの積です。着いた駅では、隣の駅から来る数を足します。',
          ),
          formula: 'v_1=Mv_0=(0,1,1,1,1)^{\\mathsf T}',
        },
        {
          heading: t('Four ways to return', 'Quatre chemins de retour', '戻り方は 4 通り'),
          body: t(
            'Each outer station has only one way out. All four journeys return to A. They differ by their middle station, so we count four even though the destination agrees. Returning along a track is allowed. In graph theory these journeys are called walks.',
            'Chaque gare extérieure n’a qu’une sortie. Les quatre trajets reviennent en A. Leur gare intermédiaire les distingue. On en compte donc quatre, même à destination identique. En théorie des graphes, ces trajets où le retour est permis sont des marches.',
            '外の駅からは A に戻るしかありません。4 経路とも A に着きますが、途中の駅が異なるので 4 通りと数えます。このように同じ線を引き返してもよい経路を、グラフ理論ではウォークと呼びます。',
          ),
          formula: 'v_2=Mv_1=(4,0,0,0,0)^{\\mathsf T}',
        },
      ],
    },
    {
      id: 'multiply',
      title: t('When a square fills up', 'Quand le carré se remplit', '二乗すると埋まるマス'),
      references: ['SparseEntries', 'SparseDot'],
      expression: `{SparseEntries[SparseDot[${matrix},${matrix}]],SparseDot[${matrix},SparseDot[${matrix},${fromB}]]}`,
      steps: [
        {
          heading: t('Change the departure', 'Changer le départ', '出発駅を変える'),
          body: t(
            'Start at B this time. After one hop we are at A. After two we can reach any outer station, including B itself. The same story holds for every other outer departure. Each pair of outer stations now has exactly one two-hop walk.',
            'Partons maintenant de B. Le premier trajet mène à A. Au second, on peut rejoindre chaque gare extérieure, B comprise. Il en va de même depuis chaque autre gare extérieure. Chaque couple de gares extérieures admet une seule marche en deux étapes.',
            '今度は B を出発します。1 区間で A、2 区間で B 自身を含む外のどの駅にも着けます。外のどの駅からも同じです。外の駅同士の各組には、2 区間の経路がちょうど一つあります。',
          ),
          note: t(
            'The small B on e means one counter at B and none elsewhere. Each M means one hop, so M² applies the same map twice.',
            'Le B en indice de e place un jeton en B et aucun ailleurs. Chaque M fait avancer d’une liaison. M² applique donc deux fois la même règle.',
            'e の右下の B は B にだけ印を 1 個置いた状態です。M 一つで 1 区間進むので、M² は同じ規則を 2 回適用します。',
          ),
          formula: 'M^2e_{\\mathrm B}=(0,1,1,1,1)^{\\mathsf T}',
        },
        {
          heading: t(
            'Count all departures at once',
            'Compter tous les départs à la fois',
            '全出発駅を一度に数える',
          ),
          body: t(
            'The square of the matrix puts those two-hop counts in columns. Four appears at A to A. Sixteen ones fill the outer block. With n outer stations the first matrix has just 2n nonzeros. Its square has n squared plus one. This growth is called fill-in.',
            'Le carré de la matrice range ces comptes en colonnes. Un quatre pour A vers A, seize uns dans le bloc extérieur. Avec n gares extérieures, la matrice a seulement 2n valeurs non nulles et son carré en a n au carré plus une. C’est le phénomène de remplissage.',
            '行列を二乗すると 2 区間の経路数が列ごとに並びます。A から A へは 4、外の駅同士の 16 マスには 1。外の駅が n 個なら元の非零要素は 2n 個ですが、二乗では n の二乗に 1 を足した数になります。これがフィルインです。',
          ),
          note: t(
            'Read the formula from right to left. Leave j for an intermediate station k, then go from k to i. The sum counts one contribution for each possible stop k.',
            'Lisons le produit de droite à gauche. On va de j à une station intermédiaire k, puis de k à i. La somme compte les possibilités pour chaque arrêt k.',
            '積を右から左に読みます。出発駅 j から途中駅 k へ、そこから到着駅 i へと進みます。和の記号はすべての途中駅 k について足すという意味です。',
          ),
          formula: '\\left(M^2\\right)_{ij}=\\sum_k M_{ik}M_{kj}',
        },
        {
          heading: t('Keep the map small', 'Garder la petite carte', '小さな路線図を使い続ける'),
          body: t(
            'For one starting vector, multiply by the original matrix twice. A sparse implementation visits each recorded connection once per hop, adding the departure count to the arrival. Here sixteen visits produce the two-hop result without storing the square. Compare the two answers in the notebook.',
            'Pour un seul vecteur de départ, appliquons deux fois la matrice initiale. Un calcul creux parcourt chaque liaison enregistrée une fois par étape et ajoute le compte du départ à l’arrivée. Ici seize visites suffisent sans stocker le carré. Comparez les résultats dans le carnet.',
            '出発ベクトルが一つなら、元の行列を 2 回掛けます。疎行列の計算では、各段階で記録した接続だけを一度ずつたどり、出発駅の数を到着駅に足せます。ここでは延べ 16 回で二乗行列を保存せずに済みます。ノートで結果を比べてみましょう。',
          ),
          formula: 'M^2v=M(Mv),\\qquad2(2n)=4n',
        },
      ],
    },
  ],
} satisfies Course
