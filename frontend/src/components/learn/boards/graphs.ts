import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'graphs',
  title: t('Graph theory', 'Théorie des graphes', 'グラフ理論'),
  subtitle: t(
    'Turn four islands into a network, cross every bridge once and find a fast route home.',
    'Transformez quatre îles en réseau, traversez chaque pont une fois puis trouvez le chemin le plus rapide.',
    '四つの島をネットワークに置き換え、すべての橋を一度ずつ渡る道と、最短時間で帰る道を探ります。',
  ),
  lessons: [
    {
      id: 'networks',
      title: t('A map without distances', 'Une carte sans distances', '距離のない地図'),
      references: ['Dot'],
      expression: 'Dot[{{0,1,1,0},{1,0,1,1},{1,1,0,1},{0,1,1,0}},{{1},{1},{1},{1}}]',
      steps: [
        {
          heading: t('Four islands, five bridges', 'Quatre îles, cinq ponts', '四つの島と五つの橋'),
          body: t(
            'A small harbour has four islands called A, B, C and D. Five bridges link them. If all we want to know is which islands we can reach on foot, we can leave out the shape of the coast and the length of each crossing.',
            'Un petit port compte quatre îles, A, B, C et D. Cinq ponts les relient. Pour savoir quelles îles sont accessibles à pied, nous pouvons ignorer le tracé de la côte et la longueur des ponts.',
            '小さな港に A、B、C、D という四つの島があり、五つの橋で結ばれています。歩いて行ける島を知りたいだけなら、海岸線の形や橋の長さを省いてもかまいません。',
          ),
        },
        {
          heading: t('Keep only the connections', 'Garder les connexions', 'つながりだけを残す'),
          body: t(
            'Shrink each island to a point called a vertex. Replace each bridge by a line called an edge. Together the vertices and edges form a graph. Moving the dots changes the picture while keeping every route intact.',
            'Réduisons chaque île à un point appelé sommet. Chaque pont devient une ligne appelée arête. Les sommets et les arêtes forment un graphe. Déplacer les points modifie le dessin mais conserve tous les itinéraires.',
            '島は頂点という点に、橋は辺という線に置き換えます。頂点と辺が作る図をグラフと呼びます。点の位置を動かしても、つながりが同じなら通れる道は変わりません。',
          ),
          note: t(
            'Either direction works on these bridges. This is an undirected graph.',
            'On peut traverser chaque pont dans les deux sens. Le graphe est non orienté.',
            'どの橋も両方向に渡れます。このようなグラフを無向グラフといいます。',
          ),
        },
        {
          heading: t('Every bridge has two ends', 'Deux extrémités par pont', '橋の両端を数える'),
          body: t(
            'Count the edges touching each vertex. This count is its degree. A and D have degree two. B and C have degree three. Adding the degrees counts every bridge twice, once from each end.',
            'Comptons les arêtes qui touchent chaque sommet. Ce nombre est son degré. A et D ont pour degré deux, B et C trois. La somme des degrés compte chaque pont deux fois, une fois à chaque extrémité.',
            '各頂点につながる辺の本数を次数といいます。A と D は 2、B と C は 3 です。次数を足すと、すべての橋を両端で 1 回ずつ、合計 2 回数えます。',
          ),
          formula: '2+3+3+2=2\\times5',
          note: t(
            'In the notebook each row marks a vertex’s neighbours with ones. Adding each row gives its degree.',
            'Dans le carnet, chaque ligne indique par des 1 les voisins d’un sommet. Sa somme donne le degré.',
            'ノートでは、各行にその頂点の隣の頂点を 1 で示しました。行ごとの和が次数です。',
          ),
        },
      ],
    },
    {
      id: 'trails',
      title: t('Every bridge exactly once', 'Chaque pont une seule fois', 'すべての橋を一度ずつ'),
      references: ['Mod'],
      expression: '{Mod[2,2], Mod[3,2], Mod[3,2], Mod[2,2]}',
      steps: [
        {
          heading: t('Pair the way in with the way out', 'Associer entrée et sortie', '行きと帰りを組にする'),
          body: t(
            'Keep the bridge counts next to the islands. Those numbers will tell us where a walk can start and finish. A painter wants to cross each bridge exactly once. Every time she visits an island in the middle of her walk, she uses one bridge to arrive and another to leave. Those bridges come in pairs. At A both bridges form a single pair.',
            'Gardons près de chaque île le nombre de ponts qui y mènent. Il va nous indiquer où commencer et finir une promenade. Une peintre veut traverser chaque pont exactement une fois. À chaque visite intermédiaire, elle prend un pont pour arriver et un autre pour repartir. Les ponts vont donc par paires. À A, les deux ponts forment une paire.',
            'それぞれの島に橋の本数を書いておきます。この数で、どこから歩き始めてどこで終われるかが分かります。塗装職人がすべての橋を 1 回ずつ渡る道を探しています。途中で島に寄るたびに、入る橋と出る橋を 1 本ずつ使います。A では 2 本の橋がちょうど一組です。',
          ),
        },
        {
          heading: t('Two unpaired ends', 'Deux extrémités sans paire', '対にならない二つの端'),
          body: t(
            'Each of B and C has an odd number of bridges. Pair them up and one will always be left over. Only the start and finish can use an unpaired bridge. So the painter must start at B and end at C, or the reverse.',
            'B et C ont chacun un nombre impair de ponts. Formons des paires, il en restera toujours un. Seuls le départ et l’arrivée admettent un pont isolé. Il faut donc partir de B et finir à C, ou l’inverse.',
            'B と C の橋は奇数本なので、二つずつ組にしても必ず 1 本余ります。対のない橋を使えるのは出発点と終点だけです。したがって B から C、または C から B に進むしかありません。',
          ),
          note: t(
            'The remainder after division by two is one for an odd degree and zero for an even degree.',
            'Le reste de la division par deux vaut un pour un degré impair et zéro pour un degré pair.',
            '次数を 2 で割った余りは、奇数なら 1、偶数なら 0 です。',
          ),
        },
        {
          animated: true,
          heading: t('One walk does it', 'Un seul parcours suffit', '実際に歩いてみる'),
          body: t(
            'Leave B for A, then go through C, D and B before finishing at C. A vertex can appear more than once. Every edge appears exactly once. This kind of walk is an Euler trail.',
            'Partons de B vers A. Passons par C, D puis B avant de finir à C. Un sommet peut apparaître plusieurs fois. Chaque arête apparaît exactement une fois. C’est une chaîne eulérienne.',
            'B から A に進み、C、D、B を経由して C で終わります。同じ頂点に何度立ち寄っても、辺はすべてちょうど 1 回ずつ通っています。これがオイラー路です。',
          ),
        },
        {
          animated: true,
          heading: t('A bridge back home', 'Un pont pour rentrer', '帰りの橋を架ける'),
          body: t(
            'Build another bridge between C and B. The painter can use it to return home. Now every degree is even. In a connected graph this condition guarantees a closed Euler trail, also called an Euler circuit.',
            'Ajoutons un pont entre C et B. La peintre peut rentrer par ce pont. Tous les degrés sont maintenant pairs. Dans un graphe connexe, cela garantit une chaîne eulérienne fermée, appelée cycle eulérien.',
            'C と B の間にもう 1 本橋を架けると、職人は出発点に帰れます。今はすべての次数が偶数です。全体がつながったグラフなら、この条件で出発点に戻るオイラー閉路が必ず存在します。',
          ),
        },
      ],
    },
    {
      id: 'shortest-path',
      title: t('The quickest way home', 'Le trajet le plus rapide', '最短時間で帰る道'),
      references: ['Dot'],
      expression: 'Dot[{{1,0,0,1,0},{0,1,0,0,1},{0,1,1,1,0},{1,0,1,0,1}},{{4},{1},{2},{2},{8}}]',
      steps: [
        {
          heading: t('Put minutes on the bridges', 'Chronométrer les ponts', '橋に時間を書き込む'),
          body: t(
            'The painter needed every bridge. On the way home, we can skip as many as we like. Back on the original five bridges, how quickly can we get from A to D? A number on each bridge shows how many minutes it takes. We call that number its weight. The quickest route may use more bridges.',
            'Pour la peinture il fallait emprunter chaque pont. Pour rentrer, on peut en éviter autant qu’on veut. Revenons aux cinq ponts d’origine. Combien de temps faut-il pour aller de A à D ? Le nombre inscrit sur chaque pont indique la durée en minutes. On l’appelle le poids de l’arête. Le chemin le plus rapide peut emprunter plus de ponts.',
            '塗装のためにはすべての橋を渡る必要がありました。帰り道では、どの橋を省いてもかまいません。元の五つの橋で A から D へ何分で帰れるでしょう。橋の数字は渡るのにかかる時間です。こうした数を辺の重みといいます。橋を多く渡るほうが早いこともあります。',
          ),
        },
        {
          heading: t('Choose the nearest stop', 'Choisir le voisin le plus proche', 'いちばん近い島から確定する'),
          body: t(
            'Starting at A we can reach C in one minute and B in four. Keep those times beside the islands. C has the smallest time. No detour can beat it because every bridge takes a nonnegative amount of time.',
            'Depuis A, on atteint C en une minute et B en quatre. Notons ces temps près des îles. C a le plus petit temps. Aucun détour ne peut faire mieux puisque les durées de trajet ne sont jamais négatives.',
            'A から C へは 1 分、B へは 4 分です。この時間を島の横に書きます。最小の時間は C までの 1 分。どの橋もかかる時間は 0 以上なので、遠回りでこれより早くは着けません。',
          ),
        },
        {
          heading: t('Improve the estimate', 'Améliorer l’estimation', '記録を更新する'),
          body: t(
            'From C, another two minutes reaches B. Replace four by three. We can also reach D through C in nine minutes. Of those two unsettled times, three is smaller. We now know that the fastest arrival at B takes three minutes.',
            'Depuis C, deux minutes de plus suffisent pour atteindre B. Remplaçons quatre par trois. On atteint aussi D via C en neuf minutes. Des deux durées encore provisoires, trois est la plus petite. Le meilleur temps pour B est donc trois minutes.',
            'C からさらに 2 分で B へ着きます。B の 4 分を 3 分に更新します。C 経由で D へは 9 分です。未確定の二つの記録で小さいのは 3 分なので、B までの最短時間は 3 分と確定します。',
          ),
          note: t(
            'An unsettled time is our best route so far. We can still replace it if a new shortcut appears.',
            'Un temps provisoire correspond au meilleur trajet trouvé jusqu’ici. Un nouveau raccourci peut encore l’améliorer.',
            '仮の所要時間は、今までに見つかった最短の時間です。近道が見つかれば、さらに短くなります。',
          ),
          formula: '1+2=3<4',
        },
        {
          animated: true,
          heading: t('Follow the best route', 'Suivre le meilleur trajet', '最短経路をたどる'),
          body: t(
            'B is just two minutes from D. That brings the total down from nine to five. We have used Dijkstra’s algorithm. Repeatedly take the smallest unsettled time and check whether leaving from there improves any other time.',
            'De B à D il faut deux minutes. Le total passe de neuf à cinq. Nous venons d’utiliser l’algorithme de Dijkstra. On choisit à chaque fois le plus petit temps provisoire puis on vérifie si les trajets depuis ce sommet améliorent les autres temps.',
            'B から D までは 2 分。合計は 9 分から 5 分に縮まりました。これがダイクストラ法です。未確定の記録から最小のものを選び、その頂点を通ると他の記録を短くできるか調べる操作を繰り返します。',
          ),
          formula: '1+2+2=5\\,\\text{min}',
        },
        {
          heading: t('Close a bridge', 'Fermer un pont', '橋を 1 本通行止めにする'),
          body: t(
            'Tap a bridge to close it. The shortest route updates. Tap it again to reopen it. Removing a bridge outside the winning route leaves the old time possible. Closing the central bridge makes the two-bridge route through B the fastest.',
            'Touchez un pont pour le fermer et voir le meilleur trajet changer. Touchez-le encore pour le rouvrir. Fermer un pont hors du meilleur trajet laisse le temps initial possible. Sans le pont central, le trajet en deux ponts par B devient le plus rapide.',
            '橋をタップして閉じると最短経路が更新されます。もう一度タップすれば開通します。元の最短経路にない橋を閉じても時間は変わりません。中央の橋を閉じると、B を通る 2 本の橋の道が最短になります。',
          ),
          note: t(
            'The notebook compares all four simple routes. Its columns follow the bridges AB, AC, BC, BD and CD.',
            'Le carnet compare les quatre chemins sans répétition de sommet. Les colonnes suivent les ponts AB, AC, BC, BD et CD.',
            'ノートで、同じ頂点を繰り返さない四つの経路を比べます。列は順に AB、AC、BC、BD、CD の橋を表します。',
          ),
        },
      ],
    },
  ],
} satisfies Course
