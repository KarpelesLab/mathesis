import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'parallel',
  title: t('Parallel computation', 'Calcul parallèle', '並列計算'),
  subtitle: t(
    'When eight people share a calculation, what keeps it from finishing eight times faster?',
    'Si huit personnes se partagent un calcul, pourquoi ne va-t-il pas toujours huit fois plus vite ?',
    '8 人で計算しても 8 倍速くなるとは限りません。なぜでしょうか。',
  ),
  lessons: [
    {
      id: 'split',
      title: t('Sharing one sum', 'Partager une somme', '一つの和を分担する'),
      references: ['Power', 'Dot', 'Part'],
      expression:
        '{1^2+2^2+3^2+4^2,5^2+6^2+7^2+8^2,Part[Dot[{{1,2,3,4,5,6,7,8}},{{1},{2},{3},{4},{5},{6},{7},{8}}],1,1]}',
      steps: [
        {
          heading: t('How many tiles?', 'Combien de carreaux ?', 'タイルは何枚？'),
          body: t(
            'Build eight square mosaics with sides of one tile, two tiles and so on up to eight. One way to count all the tiles is to count each square in turn. A square of side five has five rows of five. Its area is 25 tiles.',
            'Construisons huit mosaïques carrées de côtés un, deux et ainsi de suite jusqu’à huit carreaux. Comptons les carreaux de chaque carré à tour de rôle. Un carré de côté cinq a cinq rangées de cinq. Il occupe 25 carreaux.',
            '一辺が 1 枚、2 枚と増えて 8 枚までの正方形をタイルで作ります。順番にそれぞれの枚数を数えましょう。一辺 5 枚の正方形は、5 枚ずつ 5 列で 25 枚になります。',
          ),
          formula: '1^2+2^2+\\cdots+8^2',
          animated: true,
        },
        {
          heading: t('Two independent jobs', 'Deux tâches indépendantes', '独立した二つの作業'),
          body: t(
            'Give the first four squares to one person and the last four to another. Neither needs to wait for a number from the other. Each can multiply and add independently. For this model, multiplying two small numbers takes one beat, regardless of their value.',
            'Confions les quatre premiers carrés à une personne et les quatre derniers à une autre. Chacune peut multiplier et additionner sans attendre de résultat de l’autre. Dans ce modèle, une multiplication de petits nombres prend un temps, quelle que soit leur valeur.',
            '最初の 4 枚と残りの 4 枚を別々の人に任せます。相手の答えを待たずに、それぞれ掛け算と足し算ができます。ここでは小さな数どうしの掛け算は値に関係なく 1 拍とします。',
          ),
          formula: '1+4+9+16=30,\\qquad25+36+49+64=174',
          animated: true,
        },
        {
          heading: t('One last meeting', 'Un dernier rendez-vous', '最後に合流する'),
          body: t(
            'Both subtotals must arrive before the final addition. Regrouping exact integers preserves the answer, so each person can send one number instead of every intermediate result. This last addition is a dependency that shapes the schedule.',
            'Les deux sous-totaux doivent arriver avant l’addition finale. Regrouper des entiers exacts conserve le résultat. Chacun peut donc transmettre un seul nombre. Cette addition finale impose une contrainte sur l’ordre des opérations.',
            '最後の足し算は二つの小計がそろうまで待ちます。整数の和はまとめ方を変えても同じなので、途中経過をすべて伝えずに小計一つを渡せます。この依存関係が作業の順番を決めます。',
          ),
          formula: '30+174=204',
          note: t(
            'The optional parallel feature of puremp enables explicit operations over CPU threads. This notebook compares arithmetic results. The board illustrates an ideal schedule and does not measure browser speed.',
            'L’option parallel de puremp permet des opérations explicites sur plusieurs fils d’exécution du processeur. Le carnet compare des résultats. Le tableau illustre un ordonnancement idéal sans mesurer le navigateur.',
            'puremp のオプション機能 parallel は CPU スレッドで並列処理を行う専用の演算を有効にします。ノートでは計算結果を比較します。図は理想化した実行順序で、ブラウザ速度の測定ではありません。',
          ),
        },
      ],
    },
    {
      id: 'lanes',
      title: t('One instruction, four lanes', 'Une instruction, quatre voies', '一つの命令で四つの計算'),
      references: ['Dot', 'Power', 'Part'],
      expression: '{1^2+5^2,2^2+6^2,3^2+7^2,4^2+8^2,Part[Dot[{{26,40,58,80}},{{1},{1},{1},{1}}],1,1]}',
      steps: [
        {
          heading: t('The same move everywhere', 'Le même geste partout', '同じ操作を一斉に'),
          body: t(
            'Two people can share the job of squaring eight numbers. A single processor can sometimes share it another way. Imagine four lanes side by side. Put 1, 2, 3 and 4 in them. One instruction squares all four inputs, with each answer staying in its own lane.',
            'Deux personnes peuvent se partager huit nombres à élever au carré. Un seul processeur peut parfois répartir le travail autrement. Imaginons quatre voies côte à côte. Déposons-y 1, 2, 3 et 4. Une instruction élève les quatre nombres au carré. Chaque résultat reste dans sa voie.',
            '8 個の数の二乗を 2 人で分担できました。一つのプロセッサの中でも別の分け方ができる場合があります。横に並ぶ 4 本のレーンに 1、2、3、4 を置きます。一つの命令で 4 個とも二乗され、各結果は元のレーンに残ります。',
          ),
          formula: '(1,2,3,4)\\longmapsto(1,4,9,16)',
          animated: true,
        },
        {
          heading: t('Reuse the lanes', 'Réutiliser les voies', '同じレーンをもう一度使う'),
          body: t(
            'Send the next four numbers through the same lanes and keep both rows of results. The shape of the operation is identical. This is what SIMD means, a single instruction operating on multiple data items.',
            'Faisons passer les quatre nombres suivants dans les mêmes voies. Gardons les deux rangées de résultats. L’opération est identique. C’est le sens de SIMD, une seule instruction appliquée à plusieurs données.',
            '同じレーンに次の 4 個を通し、どちらの行も残します。操作の形はまったく同じ。一つの命令で複数のデータを処理するこの方式を SIMD と呼びます。',
          ),
          formula: '(5,6,7,8)\\longmapsto(25,36,49,64)',
          animated: true,
        },
        {
          heading: t('From four lanes to one number', 'De quatre voies à un nombre', '四つのレーンから一つの数へ'),
          body: t(
            'Add down each column in one more instruction. Four subtotals remain. We still need to combine values across lanes. This final step is called a reduction. With rounded floating-point arithmetic, changing the grouping can change the last digits.',
            'Additionnons chaque colonne en une instruction de plus. Il reste quatre sous-totaux à réunir entre les voies. Cette dernière étape s’appelle une réduction. En virgule flottante, les arrondis peuvent modifier les derniers chiffres selon le regroupement.',
            'もう一つの命令で列ごとに縦に足します。残った四つの小計はレーンをまたいでまとめる必要があります。これをリダクションと呼びます。浮動小数点では、まとめ方によって丸めの影響で末尾の桁が変わることもあります。',
          ),
          formula: '26+40+58+80=204',
          note: t(
            'The four lanes illustrate the idea. The optional simd feature in puremp uses nightly Rust for selected floating-point operations. Exact notebook integers here simply make the grouping easy to check.',
            'Les quatre voies illustrent le principe. L’option simd de puremp utilise Rust nightly pour certaines opérations en virgule flottante. Les entiers exacts du carnet facilitent la vérification.',
            '4 レーンは説明用です。puremp の simd 機能は一部の浮動小数点演算に Rust nightly を使います。ここではまとめ方を確かめやすいようにノートで整数を使っています。',
          ),
        },
      ],
    },
    {
      id: 'schedule',
      title: t('The fastest possible schedule', 'Le meilleur temps possible', '実行時間の限界'),
      references: ['Ceiling', 'Log2'],
      expression: '{8+7,1+Log2[8],Ceiling[15/4],2+1+1+1}',
      steps: [
        {
          heading: t('Count the work', 'Compter les opérations', '作業量を数える'),
          body: t(
            'Even with four lanes, combining the answers takes time. How quickly could several workers finish the same sum? Count each multiplication or addition as one beat for one worker. Square all eight numbers. Add pairs to get four totals, then two, then one. That makes fifteen operations in all.',
            'Même avec quatre voies, rassembler les réponses prend du temps. À quelle vitesse plusieurs personnes pourraient-elles calculer la même somme ? Comptons un temps par multiplication ou addition pour une personne. Formons les huit carrés puis ajoutons-les par paires. On obtient quatre sommes, puis deux, puis une. Cela fait quinze opérations.',
            '4 レーンでも答えをまとめるには時間がかかります。同じ合計を何人かで計算したらどれくらい速く終わるでしょう。掛け算か足し算を 1 人が 1 拍で行います。8 個の数を二乗し、2 個ずつ足すと合計が 4 個、次に 2 個、最後に 1 個。全部で 15 回の計算です。',
          ),
          formula: 'W=8+4+2+1=15',
          animated: true,
        },
        {
          heading: t('Trace the longest chain', 'Suivre la chaîne la plus longue', '最長のつながりをたどる'),
          body: t(
            'A result can only be used once it exists. Follow one product through three additions. Those four operations must occur in order, even with unlimited workers. This longest chain is the span. Eight workers can reach it here by completing one level per beat.',
            'Un résultat doit être disponible avant de servir. Suivons un produit à travers trois additions. Même avec une infinité de personnes, ces quatre opérations doivent se suivre. Cette plus longue chaîne est le chemin critique. Huit personnes suffisent ici pour finir un niveau par temps.',
            '計算結果は完成してから使えます。一つの積から 3 回の足し算をたどると、この 4 演算は人数が何人でも順番に行う必要があります。この最長の経路をクリティカルパスと呼びます。ここでは 8 人いれば各段を 1 拍で終えられます。',
          ),
          note: t(
            'The symbol log₂ 8 counts halvings. Start with eight results, then keep four, two and one. That takes three rounds of addition after the first multiplication.',
            'Le symbole log₂ 8 compte les divisions par deux. De huit résultats, on passe à quatre, deux, puis un. Il faut trois tours d’addition après la multiplication initiale.',
            'log₂ 8 は半分にする回数です。8 個の結果が 4 個、2 個、1 個になります。最初の掛け算の後に 3 段階の足し算が必要です。',
          ),
          formula: 'D=1+\\log_2 8=4',
          animated: true,
        },
        {
          heading: t('Four workers, five beats', 'Quatre personnes, cinq temps', '4 人なら 5 拍'),
          body: t(
            'With four workers, the products need two beats. Three more beats finish the additions. Four beats would fit fifteen tasks in principle, yet every product needs three later additions. Finishing in four beats would force all eight products into the first beat. Five is optimal here.',
            'À quatre, il faut deux temps pour les produits puis trois pour les additions. Quatre temps offriraient assez de places pour quinze tâches. Mais chaque produit précède trois additions. Pour finir en quatre temps, il faudrait réaliser les huit produits dès le premier. Cinq est donc optimal ici.',
            '4 人なら掛け算に 2 拍、足し算にあと 3 拍です。4 拍でも 15 個の仕事を入れる枠はありますが、どの積の後にも 3 回の足し算が必要です。4 拍で終えるには最初の 1 拍で八つの積すべてが必要なので、最短は 5 拍です。',
          ),
          formula: 'T_p\\ge\\max(\\lceil W/p\\rceil,D)',
          animated: true,
          note: t(
            'On real hardware, starting workers and moving data also cost time. The optional parallel-pool feature of puremp lets repeated operations reuse workers.',
            'Sur machine, lancer des fils et déplacer les données prend aussi du temps. L’option parallel-pool de puremp permet de réutiliser les fils d’une opération à l’autre.',
            '実際にはスレッドの起動やデータの移動にも時間がかかります。puremp の parallel-pool 機能を使うと、繰り返す処理でスレッドを再利用できます。',
          ),
        },
      ],
    },
  ],
} satisfies Course
