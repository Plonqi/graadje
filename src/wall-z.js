/*
 * Achtergronden waarmee de Galaxy Z-toestellen uit de doos komen: een lint in de vorm van een 8 (Z Fold8 en Z Flip8)
 * en licht dat om een punt draait (Z Fold7 en Z Flip7). De kleuren zijn afgelezen van Samsungs productfoto's, de
 * vormen zijn hier getekend. Rekeneenheid: het beeld is altijd 100 hoog.
 */
/** Per kleur: achtergrond (8 rijen), voorste lint (over zijn lengte, telkens dwars gemeten), achterste lint, kruising. */
const TINT8 = {
  cream: { bg: 'f2d4caeed3cce4d1d2e0d0d6 f2d4caefd3cbe3d1d3dfd0d5 f0d3cbead3cfe4d2d2dbd0d4 e7d6d1e3d9d8dfd8dadad4d6 ddd8d6e2dad8dfd9dbd9d7d8 d9d7d8d9d7d9d9d7d9d9d7d7 d5d3d6d6d4d7d6d4d7d5d3d6 d0cfd4d0cfd4d1cfd4d1cfd4',
    a: 'bb9095bd9197bd9199bc9198bc8f98 c399a0c89fa6cba2a8c79da3c3989f ba9398c59ea3ceabafcca7abbf959a cba9aecfafb4d4b4b7d2b2b5d8babc cfb0b5d6b9bddcbfc3dabdc1d2b2b5 cdb0b5d8bdc2ddc3c7dcc2c5d6b8bc cfb8bdd8c1c7decaccdfcaccdbc1c5 d0c0c5dacacfe0d2d5e1d1d4dac4c9 d5cad0dcd1d5e1d5d9deced2d6c5cc d3ced4dad5dbded5dbd8cdd4d5cad0 cec9cfd6d3d8d9d4d9d4ced2cec5ca c0bfc7cccbd1cecdd3cac7cec4bec6 b4b7c2c1c4cdc5c5cfc2c2cab9b8c3 a4aab6b9bdc9b8bcc8b8bac6aeb2be 8c949fa7afbca6aebca8aebca8aeba 727c88929baa939bad9fa6b99ea5b4 656e7c6f79877d86968590a087919f',
    b: 'e7bdbbe2b9b9e1b8ba eec7bfebc5c2e1bcbd eec7bfeecdc6e9c6c5 eacac5edd2cbe6cccb e4cdcbe6d3d2e3d0d0 e1cfcee5d3d2e0d3d4 cec6cad5ccd0ded5d9 c7c2c8d5cccfd9d3d5 c0bfc5d6d2d3d6d2d1 b9bac1cfcdd0cfcbcc b2b7bfc7c8ccc5c4c8 c2c3cbbdc1cab6bbc4 b2b9c3afb8c0afb8c1', x: 'dcc9cde0d1d4d6c9d0 d9c8cedacdd5d1c6ce d5c5cfd4c8d2c9c2ca' },
  graphite: { bg: 'e1c7b8d8c0b0c3ac9cb9a493 e1c7b8dac2b2bba798b09e90 dbc4b5cbb8aabeac9fa6998f c1b4aab7aea6aaa59f9d9893 a5a4a0b3aca5aca7a1999b98 949899999b99999b99929798 858a8d8c90918c909184898c 71797c71797c71797c71797c',
    a: '73625575655875655a73645a716259 8673638e7a6a927e6d8775667f6e61 846e5e907a689d8673967f6e7c6958 947d6b9e8775a68f7da18a78a59181 968170a5907fae9a89a89584938172 8f7e6ea49282ae9c8daa998a998779 908276a19285ae9f92ae9e919e9085 8b847c9e958cada399aea1989f9288 908d89a09b96aea59ca99e95968d85 8d8e8f9c9c9aa4a09d999590908d8b 8184889597969999978e908f7e7f81 70757b83878a858a8d7c81846d7177 636a7272797f757c826f757b5e656e 545c63666f78677077616a73535b62 454c52545d66555e67535c65505962 3a4148444d55444d5646505949515a 343b433941483f4851414a533f4850',
    b: 'bba08bb69b87b49b86 caaf9ac6ab98b79f8b caaf9ccfb4a3c5ab98 c2ad9dccb4a5c3ae9f b9a89cc2b0a2bdac9d b4a69cbfada0aea49a 8c88859a938ea49f99 7d7b7b97928e9a9995 75767a9090908f9190 6c7175858688838486 646b71767b7f767a7d 6e757a697076636a70 5d646c5c636a5d646a', x: 'a5998faea49b938e8a a0968da49b938c8785 938b8695908c7c7c7e' },
  lavender: { bg: 'fbd7cbfbd9cffbdfdbfbe1e0 fbd7cbfad8cdfbdfdcfbe1e0 f8d7cef5d9d5f5dbdaf9e1e1 efd9dbe7d7e2e6d7e4eddbe3 e4d7e6e5d7e4e3d6e5e4d8e6 ded2e6dbcfe5dbcfe5ded2e6 d5c7e0d8cae2d7cae2d5c7e0 cab9d7cab9d7cab9d7c9b9d6',
    a: 'b084bbb386beb485c1b484c1b282c0 b88dc0be93c5c096c6bb8ec2b888c2 ae82b1ba90c1c49fcabf95c6af7eb4 bda1d0c5a6d0cdabd0c7a3cfd1aece bea8d4ccb1d7d6b7d7d0b1d5be9acc bca7d3ceb6dad8bbd9d4b8d8c4a5d3 c0b0dccebaddd9c1dbd7bfdccab3db c1b4dccfc0dfdac6dfd6c3dfc8b8dc c5b9e0cfc2e2d7c7e0d2c0dec2b2de c8b7dfd1c1e5d3c5e4c9bbdec4b7e1 c4aeddcebee2d0c2e3cbbde0c2b3dd c2a3d6ccb5ddcdb9dec8b4dbbfa8d8 bf98d2c8abd9c9aed9c6aad8bb9dd1 b589c8c5a2d5c6a5d6c39fd2b692ca a57bbaba93cdba94ceba93ccb78fc9 9769b1ad81c4ae83c4af85c5b188c5 9166b09a6eb7a178bb9f77b89e74b9',
    b: 'edb7b9ebb5b9eab7bd f1c4c0f1c4c3ecbfc1 eec5c5f3cbc9f1c8c7 ebc8ccefd0d1efd0d2 e7cad2e8d1d6ead1d6 e2cad5e6cfd7e1cedd cdb4d6d3bfdadccee2 c4abd4d3c0dddacde3 c0a9d7d4c5e5d7cae3 b9a5d8cabfe1c9c0df b8a1d8c5b3ddc0b1da c4afdabfa7d9b7a0d2 b69bd1b499d1b39ad3', x: 'cdbcdbd7c5ddc5b7de cab7ddcfbcdbc1b0da c3b1dac8b4d9bda7d7' },
  pistachio: { bg: 'faeac9f8ebcbf3f0cff0f3d2 fae9caf8eacaf1f1d1f0f4d3 f7eacaedebcdebedcfedf3d2 e6e9ccd4e7cfcfe7d1dbecd1 cee5cdcfe6cfcae6d0c6e4ce b7dbccb2d9cdb2d9cdb6dbcc a2d0cba7d3cca7d3cba2d0cb 8bc6c98bc5c98bc5ca8bc6c9',
    a: '539b6c579e70569f71539e72509d73 6fb27d79b9857ebc8870b17f64a97a 71aa7881bc8892c89487c08d63a471 8bc99298ce9a9fd1a096ca9ab0d0a9 94cb99a3d5a4add9aba6d4a68bbd92 90c897a7d7a9b3ddafaed7ab94c69b 99d0a5abd9b0b9dfb6b6ddb5a2d0aa 9cd1b0b0dcbbbde1c1badfbea8d2ae a0d3bbb0dcc2bde2c5b4dcbd9dcfb4 95cfc2a5dbcbacddcaa4d5bf9dd2be 89c8bd9ed5c7a4d8ca9dd6c58fcebb 73beb888ccc48dcfc689cdc17bc5b8 62b5b575c3c277c5c275c4bf67bbb3 51a8aa68bbbf67bbbf62babc57b1af 3f969b56b1b654adb554afb650adb1 29899145a2aa43a0a745a1ab47a6ac 25838b2d8c9539959d3a939d33929a',
    b: 'cbd59cc4d397c3d597 dfdbb0dcdbaacfd6a2 dcdcb7e8dfb9e0ddaf d7dcb7e4e0c0dfe1bc cddbb7d9e1c4d9e1c1 c4dab8d5e0c3c5dfc5 95c7afa1d0babcdeca 87bea7a0d0bab5dbc8 80bcaaa0d5c1aad7c6 77b8aa96d1bf96d0be 72b7ad8bcbbe86c7ba 85c3bd7fc6bc74bab3 73bbb670b8b36eb6b2', x: 'b0d7b5bcdec19fd3ba a7d3b6abd7be90cab4 9bceb599ceb781c1af' },
  violet: { bg: 'f9c3abf4bfafedbab7e9b6bd f9c3abf2bdb3edbab8e6b4bf f4b09fefbdb9e9b9bdd68699 e8bac0eabbc5eabac6dbb0cc dab3cde1b7cbddb4cfd6afd1 d7acd1d1acd2d1acd2d1acd2 c79dd1c8a2d1c8a2d1c197cb c29acec29acec29acec199ce',
    a: 'c15d7bc05d7abe5b79bd5978bc5977 cf647cd16b7fd56f82cb677dc6627b d6667ed86c80dd7887d77181c76274 d97385dd7c8ae08390da7c8bce7686 d7758add8393e18c9cdd8596cc7285 d47890db8598e08e9edc8999d0778c d07692d8879dde92a4db8ea0d37e96 ca799cd58aa6dc97aadb93a7d38099 c97fa5d38eacdb99aed890a7cb7598 c684b0d192b6d796b3cf83a3ca80a8 be76a9ca8cb4ce90b6cb87b0c376a5 af68a5be7db2c282b4bf79aeb867a3 a55ea4b271b1b775b4b36cadaf64a7 9855a0a867b1a768b1a45fae9e52a5 8442929956a89753a79853a8974ea4 7e3e9187439a843f988e48a18d469c 773a8a7c3c8e834197833f967d3c8f',
    b: 'ef9e95eb9a93e89794 f5aa97f1a89ae79f9a f4ad99f4b1a0efaba0 edaca4f2b3a7edb3ad e9aeafedb6b5edb6b9 e5aeb4ebb4b6e3afbc cd90b2d69db8dbaac3 c482aed39cbad4a4c4 bc7bb2ce9cc2cb9dc4 b371b0c592bec492bc ac6aafb982b9ba81b4 aa6eb1af74b5ac71b5 a668b1a466b1a568b3', x: 'd5899edc99abcd82a3 d3849dd88fa3c97ba0 ce7c9ad184a0c0709e' },
  green: { bg: 'f7dbaff8d9b2f8d4b6f9d1b8 f6dbaef3d6b0f1d3b2efcfb6 f7d0a4efd4afead1b0e7bf9c e3d1a9e6d0abe5cfaad6caa9 d2cca5dbcda6d6cba6cecaa4 c8cca4c5c8a2c5c8a2c7c9a3 adc3a1b2c3a0b1c39fa6ba95 98ba9d98ba9d98ba9d98ba9d',
    a: 'f5a184f6a285f5a184f4a180f3a07e f4a185f2a587f3a88af3a786f4a582 f2a484f2a889f3b291f2b28deeaa81 efb492f1b693f3b993f1b990f0bd8f e7bd93ebc095efc398edc293ebbe89 dfc394e5c899ebcc9de8ca99e4c28b cfc290d7c998e0d09fdecc9ad7c390 bbbb8bc7c594d3cc9bd3c996cbbe89 aeb782bdc18ecdca97c8c48fa6a970 8aa67699b17fa6b883a2ae75a1af7a 7b996f8eaa7a94af7f92ad7d8ba675 618866789d7480a2787da176789b70 5680626991717197736e96716d946e 4e775e5e896d628a6b638c6c608969 456e575b856c557d635c85695b856a 3f6b544c765e456d54517b6348735a 3a63493c664b416d52416c54456d53',
    b: 'f8c598f7c39bf8c39e f7cc9bf6cc9cf4c59e f5cd9bf6d09ef4cc9d eac48df1d09eeecda0 e0c28deccda1ebcca2 dbc08ce9ca9cddc79c b7b07cc9b886d2c599 a5aa77c5b885c6c096 9da879bcbb8bb9bd92 94a479acb389acb389 899b749aa9829aa77f 839d7a869e7a849b73 7a957176936e79936c', x: 'cbc08bcdc692b0b57d bbb47eb9b67d9da66c a6ab6f9da96c809a62' },
  pink: { bg: 'f6d6a7f8d7adf7d9b9f8d9bd f7d7a8f6d2aef6d2b7f6d3be f6d3a8f5d0aff5cfb7f2ccbe f3ccaef2bba5f0b7b0eec1bb f0c2b4f3bdabf0b9b3edbcb8 edbab7ecafb3ecacabecb9b8 e7b2bae495acecaeafeab5b9 e4aebce6a4c2eab2b7eab6b8',
    a: 'bc5f83b95b83d77597e6859feb8aa3 e878ade576ace072abec89a5f395a0 e794a7ed84b2ea83b1dc82a7d37ca0 e284a2eb88b2ec8db7e684b2dc7eaa e386a8ed93b6ee9abceb95b6df82a8 e49aaaed98b1ee9ebaed9bb2e58da4 e592a2ee9fafeea4b5f0a3aee8a6a0 ec9c99eda5a6f1aaaff0a8a8ea9c90 eea193efaaa3f1acabefa79deba082 eb8a7fee9a8ef19e8bf0a388ed9c7f ea9b96efa6a0efaaa3eda899ec9e8b ea929dec9fa8eea0a6ed9d9ce88d95 e687aae994b2eb94b2ea92abe27ea1 d97ba5e78ab8e889bce985b8e076ac d872ace177b4e279b8e273b5e273b0 da76b1db75b2d863b1d961afdd6caf da76b1db75b2da76b1d55daad052a5',
    b: 'f5a497f39b9cf297a1 f5ba8ff2b399f5d5ae f5c18cf3c296f1ba9c f4c291f5c69af4c6a8 f2bf97f3c1a1f4c0a9 f5b89af6bfa1f0af9f f29682f1a38eeca393 f19480f1a998f0b4a7 ef9087efa698efb0a3 ee9692efa79aeda79a ee9b96eea198efa59a ee9b96eea198efa59a ee9b96eea198efa59a', x: 'efa496f1ada4efa394 f1a68df3aa92f19c84 f0a587f3a289ef907a' },
  mint: { bg: 'f7f2c2f7f6c4f0efbaedeeb7 f7f3c3f3f1beecefbce8ecb8 f7f3c2f1f0bfeaeebcdee9b9 f0f0bfd5e4a1cce3b2d3e5b9 dae8bdd9e7accee3b6c7e2b9 c2dfb9b2dab4b0d6adbcddb8 b2dab88cc9a4b2d8b0b7dbb9 aed9b9a4d7b9b6dbb7b8dbb9',
    a: '75994673973f92b652a7c85cafd062 a4cc5ca1ca5e99c65cb3d367c4de6d b9d37ab6d86cb3d76aa7ca6da0c168 b5d26fb9da6fbcdb74b0d66fa8cd6a b5d56ec0de7bc7e283c2de81aecf73 bfd684c4e182cbe489c9e287bad87b bad780c8e18dd0e595d1e695cfe098 bedd8ecbe29ad3e7a0d6e7a1c8dc8a bfdc9ccce3a6d4e7a7d1e499c5db88 95c68ca7d199add391b6d98bb3d581 a6d1a4b4daadb8deaeb8dba8acd69c 8ecba19ad1a89bd2a99ad1a385c693 76c29c86c8a485c9a384c6a06ab98c 65b59077c2a176c1a072bf9b5db389 5dad8c61b59264b5945db38e57b38c 6bb29267b39253a7864da4824eaa84 6bb29267b3926bb2924da180439676',
    b: 'cdde70c9de6dc7db6e e2e686dce685f3f1c1 e7e88ae9ea97e2e691 e3e88aeced9fe9ebab dbe68ce3e9a1e0e8a3 cee28fdee9a0c6dfa5 9dc887b8d496bdda9e 99c685bdd79dc4dfa6 94c786b6d89eb9daa1 9bcc93aed8a6aed7a0 a3d199a9d49dabd7a2 a3d199a9d49dabd7a2 a3d199a9d49dabd7a2', x: 'cee291d1e29dc2dc9c cae08fc7dd95b5d390 bfdc8bb4d58e9cc887' },
};
/** c = kleuren rondom het punt, r = rechts van de vouw (7 rijen), h = lichte rand links ervan. */
const TINT7 = {
  blue: { c: '657bb5 6d84c2 7288c3 778bc3 7b8fc3 7d92c2 8097c0 839ebc 86a5b9 89abb6 8cafb3 8eb2b0 8fb3ad 90b4aa 91b5aa 91b4ad 8fb4b2 8db1b5 88acb6 82a6b7 7b9fb8 7598b8 6f92b7 6b8db2 6583a9 586f9d 4b5c8f 404c82 353c72 2b2f64 232556 1f204f 1d1e4c 1c1c47 1b1a45 191842 18163f',
    r: '637ca8637ca8637ca8637ca8 7797b37797b37a99b456679c 7695b37695b3637da9536099 7291b26e8cb056679c525f99 4a56905d73a55c70a35c6da3 3e44834e57945c6ba455629c 4248864b539158609f5a64a1', h: '90b1ae 8badb0 8fb1af 88aab6 769dbb 789cb1 6481a2 47538b 3e4480' },
  jet: { c: '45434a 4b4750 4e4852 504a54 524c56 544e57 575058 595259 5b5559 5d5659 5f5859 61595a 625b59 635c5a 635c5a 625c59 605a58 5e5856 5b5554 575251 534e4e 4e4a4b 4a4647 474344 444041 3a3738 312f31 2a282b 232123 1a191a 111111 0b0b0b 060606 030303 020202 020202 010102',
    r: '3f3b3d3f3b3d3f3b3d3f3b3d 4d494a4d494a4f4b4a383538 4c48494c4849403c3d373438 494546474344393538363338 2f2d2f3d383c3c383b3c383c 2c2a2e3533383c383e383539 2b292c312f3439363d3a373d', h: '5f5a58 5c5756 5f5958 595353 4e4a4b 544e4e 423e3f 2e2c2f 29272a' },
  silver: { c: '898184 908689 94898d 998c90 9d8f94 a19297 a59499 aa979b af9a9d b49c9e b89e9e bca19e bea29e bea29e bca19d b8a09c b49e9b af9b99 aa9897 a29492 9a8e8d 948988 8e8583 8a817f 817a78 6f6a68 5f5c5a 51504f 444444 3b3b3b 333333 303030 2d2d2d 2a2a2a 272727 252525 222222',
    r: '7a72707a72707a72707a7270 9287849287849489866a6462 9085829085827b7370635f5e 8c827f887e7b6a6463625e5d 5b5653726d6a706a696e6868 4f4b4a5f5b5a6c6869656160 534f4e585453635f5f666263', h: 'b79e9a b19b97 b59e99 a99793 9b908e 9f938f 887e7b 5e5a57 514d4c' },
  teal: { c: '7aa6ac 77adaf 7aadad 7caeab 80afaa 83b0a8 87b2a8 8ab3a6 8fb5a5 95b6a4 99b9a4 9ebba4 a2bca3 a5bea4 a6bea4 a5bfa6 a2bfa8 9dbeaa 98bcac 91baae 8bb8af 84b5b1 7fb2b0 7aacad 73a5a7 6499a0 558a96 477b89 3b6b79 2f5a67 264d59 204452 1d3e4d 1b3a4a 193647 173346 142f42',
    r: '669fa2669fa2669fa2669fa2 81b2ad81b2ad84b3ac558e96 7fb1ac7fb1ac679fa2508792 7baeab76aaa9568e974f8691 46828c5c969d5c949b599099 3e74824c8390558b97518893 437785477c8a4d828f518692', h: 'a1bda8 9bbba8 a1bda8 96bbad 86b7b0 89b0a7 74a19f 50858f 427684' },
  coral: { c: 'df8177 df8377 df8678 df8978 df8e79 df927a df967a df9978 de9d78 dda178 dda578 dca878 dcab78 dbac78 dbad78 dbab79 dca87a dca57b dca17b dc9d78 da9674 d88e6e d68667 d27f62 cd785c c87259 c26b54 bb624f b3554a ac4a44 a63f3f a43b3d a2373a a23538 a23337 a23135 a03034',
    r: 'dbaa79daa779d79d76cf846a d9a379d9a579d9a178d79b76 d08a6fd49272d69775d38e70 c77061ca7864d48b6fd48c6f c05c54c56658cf7c64d4876a be584cc36053cc735cd48467 c66657c96d5aca6f5bca6f5b', h: 'dbad79 dbac7a dca97c dca17b dca178 daa375 d48c68 cc785c c06953' },
  white: { c: 'c7e2ea cae4eb d1e6ec d6e7ee deebee e4eeee edeeed f3efec f9f0ea fdf0ea feefe8 fdede5 fee9e2 fee4de fde0da fbddd7 f7dcd8 f1dbd6 ebdbd8 e4dad9 dddada d8d9db d3d8db d1d7da ced5d8 c5cfd3 bbc7cc b3c0c6 abb9c0 9fafb5 93a3aa 899aa1 84959b 809198 7e8f96 7f9198 c6e1e9',
    r: 'c5d2d8c5d2d8c5d2d8c5d2d8 d4d8dbd4d8dbd5d9dbbfd0d6 d3d8dbd3d8dbc5d2d8bfd0d7 d0d7daced6dabfd0d6c0d0d6 b1c4cbc7d7dfc5d5dcc6d6dd acbdc5bfd1d8cbdde4c1d2d8 bccad0c1ced4c5d3dac7d7de', h: 'f7dcd6 fcd9d1 f6d9d4 e8d9d9 dddddf e7e4e5 e3e1e2 d3d2d6 c7cfd2' },
  black: { c: '3c3c40 47474c 49494f 4d4d52 525257 57575d 5d5d63 63636a 696970 6e6e75 72727a 75757d 777780 797982 7b7b83 7b7b84 7b7b84 7a7a82 787880 75757c 707077 6a6971 626268 59595f 505055 46464b 3d3d40 333337 2b2b2d 222224 1a1a1c 151517 121213 101011 0e0e0f 0d0d0e 0d0d0e',
    r: '5e5e635d5d615c5c6157575b 5a5b5f59595d57575b4e4e52 47474a49494b474749414143 2828292d2d2e303031323234 1a1a1a1d1d1e222223242425 1c1c1d1e1e1e202020212122 1e1e1e1e1e1f1f1f20202021', h: '636369 6c6c72 76757b 7c7b80 7b7a7d 747373 585757 383838 2d2c2d' },
};

const rgb = (s) => [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16));
const css = (c, a = 1) => `rgba(${c.map((v) => Math.round(v)).join()},${a})`;
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const deep = (c, p) => c.map((v) => 255 * (v / 255) ** p);
/** '..rij rij..' met elk een paar kleuren achter elkaar. */
const grid = (s) => s.split(' ').map((r) => r.match(/.{6}/g).map(rgb));

/** Vloeiend vlak uit een raster kleuren, over het hele beeld of een rechthoek. */
function field(g, m, x, y, w, h) {
  const cols = m[0].length, cv = document.createElement('canvas'); [cv.width, cv.height] = [40, 64];
  const q = cv.getContext('2d'), img = q.createImageData(40, 64);
  for (let j = 0; j < 64; j++) for (let i = 0; i < 40; i++) {
    const u = (i / 39) * (cols - 1), v = (j / 63) * (m.length - 1), a = Math.min(cols - 2, Math.floor(u)), b = Math.min(m.length - 2, Math.floor(v)), c = mix(mix(m[b][a], m[b][a + 1], u - a), mix(m[b + 1][a], m[b + 1][a + 1], u - a), v - b);
    img.data.set([...c, 255], (j * 40 + i) * 4);
  }
  q.putImageData(img, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(cv, 0.5, 0.5, 39, 63, x, y, w, h);
}

/** Vloeiende lijn door punten, in n stappen. */
function curve(P, n) {
  const at = (i) => P[i] ?? (i < 0 ? [2 * P[0][0] - P[1][0], 2 * P[0][1] - P[1][1]] : [2 * P.at(-1)[0] - P.at(-2)[0], 2 * P.at(-1)[1] - P.at(-2)[1]]);
  return Array.from({ length: n + 1 }, (_, k) => {
    const t = (k / n) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(t)), u = t - i, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    return [0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u * u + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u ** 3));
  });
}
const trail = (g, pts) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); };

/** Lint tussen twee randen; de kleuren lopen mee over de lengte en dwars over de breedte. */
function ribbon(g, left, right, colors, pace = (t) => t) {
  const N = 150, M = 20, a = curve(left, N), b = curve(right, N), rows = colors.length, wide = colors[0].length, stops = [0.03, 0.2, 0.5, 0.8, 0.97];
  g.save(); trail(g, [...a, ...b.slice().reverse()]); g.closePath(); g.clip();
  const spot = (i, s) => mix(a[Math.min(N, i)], b[Math.min(N, i)], s);
  const tone = (t, s) => {
    const v = Math.min(rows - 1.0001, Math.max(0, t * (rows + 1) - 1)), r = Math.floor(v), at = wide === 5 ? stops : [0.05, 0.5, 0.95];
    let k = 0; while (k < wide - 2 && s > at[k + 1]) k++; const u = Math.min(1, Math.max(0, (s - at[k]) / (at[k + 1] - at[k])));
    return mix(mix(colors[r][k], colors[r][k + 1], u), mix(colors[r + 1][k], colors[r + 1][k + 1], u), v - r);
  };
  for (let i = 0; i < N; i++) for (let k = 0; k < M; k++) { // elk vlakje loopt iets door onder het volgende, dan zie je geen naden
    const over = Math.min(1, (k + 1.6) / M); g.fillStyle = css(tone(pace((i + 0.5) / N), (k + 0.5) / M)); trail(g, [spot(i, k / M), spot(i, over), spot(i + 2, over), spot(i + 2, k / M)]); g.fill();
  }
  g.restore();
}

const EDGE_A = [
  [[18, 11.2], [24, 8], [31.5, 6.7], [39, 7.8], [46, 11.3], [51.5, 18], [54.6, 25.5], [55.3, 31], [54, 38], [50.5, 45], [44.3, 52.2], [38, 59], [31.7, 66], [27.8, 71.5], [25.7, 77], [25.4, 80.6], [26.4, 85], [28.8, 89], [31.9, 92], [35.5, 93.7], [39.6, 94.1], [43.2, 93.5], [46.4, 92.3]],
  [[18, 11.2], [22, 9.7], [26, 9.5], [30, 10.6], [34, 14], [36.7, 18.5], [37.4, 23], [36.7, 27.5], [34, 33.5], [30.2, 38.2], [24, 45], [18, 51.3], [13, 57.5], [9.5, 64], [7.9, 70], [7.6, 76], [8.6, 82], [11, 87.4], [14.8, 92], [20.5, 95.3], [30, 97], [39.6, 96.2], [46.4, 92.3]],
];
const EDGE_B = [
  [[18, 11.2], [13.5, 15.5], [10, 21.5], [8.2, 28], [8.3, 34], [10, 40], [14, 46.5], [19, 52], [25.5, 59], [31.7, 66], [35.5, 71.5], [37.7, 77], [38, 82], [37, 86], [35, 89], [31.9, 92], [28.3, 93.7], [24, 94.1]],
  [[18, 11.2], [27, 7.6], [30.6, 11.9], [26.6, 17.3], [26.2, 25], [29.5, 34], [34, 40.5], [39, 46.8], [44, 51.5], [49, 56], [53.5, 63], [55.6, 70], [55.5, 77], [54.2, 83.2], [51.4, 87.9], [46.4, 92.3], [42, 95], [31.7, 96.8]],
];
/** De 8 op het buitenscherm. fit = [midden, breedte, hoogte, begin]. */
function eight(g, w, c, [cx, sx, sy, y0, hole = 1]) {
  const loose = (P, ...at) => P.map(([x, y], i) => [at.includes(i) ? 31.65 + (x - 31.65) * hole : x, y]); // de Flip heeft een smaller lint
  const A = [loose(EDGE_A[0], 13, 14, 15, 16, 17, 18), loose(EDGE_A[1], 4, 5, 6, 7)], B = [loose(EDGE_B[0], 10, 11, 12, 13, 14), loose(EDGE_B[1], 3, 4)];
  field(g, grid(c.bg), 0, 0, w, 100);
  g.save(); g.translate(cx, y0); g.scale(sx, sy); g.translate(-31.65, 0); g.lineJoin = 'round';
  const a = grid(c.a), b = grid(c.b); ribbon(g, B[0], B[1], b);
  // Vage tweede rand in het achterste lint
  g.save(); trail(g, [...curve(B[0], 60), ...curve(B[1], 60).reverse()]); g.closePath(); g.clip(); g.beginPath(); g.moveTo(8, 25); g.bezierCurveTo(14, 41, 28, 45, 38, 48.5); g.bezierCurveTo(43, 55, 44.8, 61, 44.8, 68); g.bezierCurveTo(44.8, 79, 40, 88, 32, 92); g.lineTo(24, 100); g.lineTo(60, 100); g.lineTo(60, 20); g.closePath(); g.fillStyle = css(mix(b[9][2], [255, 255, 255], 0.4), 0.16); g.fill(); g.restore();
  ribbon(g, A[0], A[1], a, (t) => (t * 22 < 16 ? (t * 22) / 20 : (16 + (t * 22 - 16) / 1.5) / 20)); // de punten liggen onderin dichter op elkaar
  // Waar het voorste lint over het achterste valt, schijnt dat erdoorheen
  const cross = [[31, 37.3], [36.5, 43.8], [44.2, 51.9], [38, 59], [31.7, 66], [25.5, 59], [18.8, 51.2], [24, 45]];
  g.save(); trail(g, cross); g.closePath(); g.clip(); g.save(); g.transform(13.2, 14.6, -12.2, 14, 31, 37.3); g.globalAlpha = 0.8; field(g, grid(c.x), 0, 0, 1, 1); g.restore();
  const q = g.createLinearGradient(31, 55, 31, 66); q.addColorStop(0, css(deep(a[10][2], 1.7), 0)); q.addColorStop(1, css(deep(a[10][2], 1.7), 0.35)); g.fillStyle = q; g.fillRect(18, 50, 28, 17); g.restore();
  g.lineWidth = 0.16; for (const [k, side] of [[0, A[0]], [1, A[1]]]) { trail(g, curve(side, 120)); g.strokeStyle = css(deep(a[k ? 13 : 5][2], 1.6), 0.28); g.stroke(); }
  g.save(); trail(g, [...curve(A[0], 60), ...curve(A[1], 60).reverse()]); g.closePath(); g.clip(); trail(g, curve([...B[0].slice(-3), [19.5, 93]], 40)); g.lineWidth = 0.22; g.strokeStyle = css(deep(a.at(-1)[2], 1.5), 0.3); g.stroke(); g.restore();
  g.restore();
}

/**
 * Kleuren van het binnenscherm: boven, rechtsonder, het doorzichtige vel (boven, onder), het bovenste lint (vlak, vouw),
 * het onderste lint (links, midden), het vel onderaan, linksonder.
 */
const INNER = {
  violet: 'e9b1ca fcc6ae e4accd f29b94 d495cb 8f4a9c df98bd d0688a ec9e98 c29ace', pink: 'f6bdcc fddab2 f8bec2 fab88f f3a2c4 da5cab fa9ab8 fb9a80 fbb48c e4a8c2',
  lavender: 'e3d0e0 fdd0c2 dac4d8 dfaebd b2a8d5 8877cf ca9bc7 c98fb0 e6b4b8 bfaed0', graphite: '979c98 dab8a2 a5a29a c0a694 7f8a92 485462 8d8a88 8f7f76 c4a591 71797c',
  cream: 'dcd9dc f3d6cc dcd2d6 ddb4b8 bcc3cf 7f8ba0 d6bcc6 c99aa2 e8c0bc c6c9d2', pistachio: 'b4dcd2 f8ecc8 b0dcc6 bcdca0 82cac8 2f939a 9ad2b8 74b884 d0dca4 8bc5c9',
  green: 'b4c6a4 f8dab2 c0c49a ecbc92 88a880 3f6b50 a9b888 e09c78 f5c39a 98ba9d', mint: 'b4dcb4 f6f4c2 b8e0ac d4e68c 86caa4 459a7c b4dc8c a4cc60 dce68c 8cc9a4',
};
const roles = (key) => { const [top, end, haze, glow, body, dark, soft, red, sheet, cool] = (INNER[key] ?? INNER.graphite).split(' ').map(rgb); return { top, end, haze, glow, body, dark, soft, red, sheet, cool }; };
function tools(g) {
  const lin = (x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); for (const [o, col, a = 1] of st) q.addColorStop(o, css(col, a)); return q; };
  /** Vlak met een kleurverloop; edge = [lijn, kleur, breedte, sterkte]: naar die rand toe wordt het donkerder. */
  const layer = (d, fill, edges = []) => {
    const p = new Path2D(d); g.fillStyle = fill; g.fill(p); g.save(); g.clip(p);
    for (const [line, col, wide, power] of edges) { const l = new Path2D(line); for (let w = 0.25; w < wide * 2; w *= 1.17) { g.lineWidth = w; g.strokeStyle = css(col, power * 0.092); g.stroke(l); } }
    g.restore();
  };
  return { lin, layer };
}
/** Golf op het binnenscherm van de Fold8 Ultra en (wat smaller) de Flip8. Vlak van 90 x 100. */
function wave(g, key) {
  const k = roles(key), { lin, layer } = tools(g);
  g.fillStyle = lin(26, 0, 78, 92, [[0, k.top], [0.42, mix(k.top, k.end, 0.15)], [0.78, k.end], [1, k.end]]); g.fillRect(-20, -20, 130, 140);
  layer('M40 -20 C41 -4 38 5 35 9.5 L70 16 L112 -6 L112 -20 Z', css(k.haze, 0.22)); layer('M80 -20 C82 0 77 9 69 16 L90 8 L112 -10 L112 -20 Z', css(k.body, 0.24));
  layer('M65 19 C74 28 80.7 38 80.7 48 C80.7 55 78 60 73.5 61.9 L50 63 L45 51.2 C46.6 48 46.8 43 44.5 39.5 C41.5 34.8 38 31.5 39 27.6 C40.5 23.5 46 22.4 52 21.8 Z', lin(56, 20, 62, 62, [[0, k.haze, 0.55], [0.45, mix(k.haze, k.glow, 0.35), 0.75], [1, k.glow, 0.95]]), [['M65 19 C74 28 80.7 38 80.7 48 C80.7 55 78 60 73.5 61.9', mix(k.red, k.glow, 0.5), 5, 0.24], ['M44 55 C46.6 48 46.8 43 44.5 39.5 C41.5 34.8 38 31.5 39 27.6 C40.5 23.5 46 22.4 52 21.8 L66 19', k.soft, 6, 0.3]]);
  layer('M42.5 63.8 C43 77 53 92 82 95 L112 96 L112 125 L9 125 C10 96 15 80 20.5 74 C27 68 35 64.4 42.5 63.8 Z', lin(18, 80, 92, 104, [[0, mix(k.sheet, k.red, 0.35)], [0.4, k.sheet], [1, mix(k.sheet, k.end, 0.75)]]), [['M42.5 63.8 C43 77 53 92 82 95 L112 96', k.red, 9, 0.3]]);
  layer('M28 69.5 C23 82 23 96 32 125 L8 125 C10 96 15 80 20.5 74 Z', css(k.red, 0.12));
  layer('M-20 95 C-10 60 14 49 32.5 49 C39 49 43 50 46 51.3 C42 56 34 60 27.5 66.5 C18 76 11 88 9 125 L-20 125 Z', lin(20, 50, 6, 100, [[0, k.soft], [0.35, mix(k.soft, k.top, 0.4)], [1, mix(k.top, k.sheet, 0.35)]]), [['M-20 95 C-10 60 14 49 32.5 49 C39 49 43 50 46 51.3', mix(k.soft, k.red, 0.5), 8, 0.32]]);
  layer('M14 52.5 C20 49.6 26 49 32.5 49 C38 49 42 50 45.5 51.3 C54 54.5 60 60 67 62 C70 62.6 72 62.4 74 61.7 C70 64 62 63.6 52 63.1 C40 63 27 67.5 18 77 L14.5 82.5 C18 75.5 24 69 31 63 L18 62 L14 52.5 Z', lin(16, 56, 74, 62, [[0, k.red, 0], [0.24, k.red, 0.5], [0.5, k.red, 0.95], [1, mix(k.red, k.glow, 0.6)]]), [['M45.5 51.3 C54 54.5 60 60 67 62 C70 62.6 72 62.4 74 61.7', deep(k.red, 1.3), 6, 0.3], ['M52 63.1 C40 63 27 67.5 18 77', deep(k.red, 1.25), 4, 0.3]]);
  layer('M42.7 63.6 C42.4 59 43.4 55 45.3 51.3 C54 54.5 60 60 67 62 C60 63.8 52 63 42.7 63.6 Z', css(mix(k.red, k.glow, 0.4), 0.35));
  layer('M21 20 C21 13 27 9 36 9 C48 9 56 14.8 70 14.9 C82 14.6 88 8.5 112 -14 L112 -10 C88 9 80 15.8 65 19.2 C52 22 43 21.5 39.5 26.2 C36.4 31 42 35.5 45.2 41 C47 44.4 46.9 48 45.2 51.2 C46 45.5 45 40 38.6 36.2 C30 32 21 27.5 21 20 Z', lin(22, 14, 62, 26, [[0, k.body], [0.45, mix(k.body, k.dark, 0.18)], [1, mix(k.body, k.dark, 0.7)]]), [['M112 -10 C88 9 80 15.8 65 19.2 C52 22 43 21.5 39.5 26.2 C36.4 31 42 35.5 45.2 41', deep(k.dark, 1.12), 9, 0.85]]);
}
/** De bredere golf van de Fold8. Vlak van 132,5 x 100. */
function sweepWave(g, key) {
  const k = roles(key), { lin, layer } = tools(g);
  g.fillStyle = lin(4, 20, 118, 26, [[0, mix(k.cool, k.top, 0.4)], [0.34, k.top], [0.75, k.end], [1, k.end]]); g.fillRect(0, 0, 133, 100);
  g.fillStyle = lin(74, 40, 22, 100, [[0, k.cool, 0], [1, k.cool, 0.9]]); g.fillRect(0, 0, 133, 100);
  layer('M20.5 0 C25 5 27.4 10 26.6 14 L30 8 L30 0 Z', css(k.body, 0.5));
  layer('M29.8 17 C38 13 48 12 56 12 C70 12 80.5 20 80.5 28 C80 40 66 44 58 53.5 C53 49 46 49 40 51 C34 53 27 52.5 26.3 45 C26.5 36 29.5 27 29.8 17 Z', lin(30, 14, 52, 54, [[0, k.haze, 0.12], [0.5, k.haze, 0.55], [1, mix(k.haze, k.body, 0.5), 0.9]]), [['M29.8 17 C38 13 48 12 56 12 C70 12 80.5 20 80.5 28', k.soft, 4, 0.2], ['M58 53.5 C53 49 46 49 40 51 C34 53 27 52.5 26.3 45', k.body, 7, 0.4]]);
  layer('M61 55 C66 60 74 62.5 81 62.5 C104 62 124 34 128 0 L133 0 L133 100 L80 100 C72 90 64 72 61 55 Z', lin(66, 70, 134, 62, [[0, mix(k.glow, k.soft, 0.55), 0.9], [0.4, mix(k.glow, k.top, 0.45), 0.9], [1, mix(k.end, k.top, 0.4), 0.75]]), [['M61 55 C66 60 74 62.5 81 62.5 C104 62 124 34 128 0', k.glow, 7, 0.24]]);
  layer('M66 72 C71 84 82 90 97 90.4 C110 90.5 124 90 133 88 L133 100 L80 100 C74 93 69 83 66 72 Z', css(k.soft, 0.13));
  layer('M52.5 100 C45.5 85 45.5 66 58 53.5 C60 56 61.5 60 63.5 66 C66 76 72 88 80 98 L81 100 Z', lin(58, 54, 58, 100, [[0, mix(k.body, k.dark, 0.35)], [0.45, mix(k.body, k.soft, 0.25)], [1, mix(k.body, k.top, 0.25)]]), [['M52.5 100 C45.5 85 45.5 66 58 53.5', k.dark, 6, 0.5]]);
  layer('M58 53.5 C66 44 80 40 80.5 28 C81 38 73 46 71 60 C70 74 72 86 80 98 C72 88 66 76 63.5 66 C61.5 60 60 56 58 53.5 Z', lin(76, 30, 70, 98, [[0, mix(k.soft, k.haze, 0.2)], [0.35, mix(k.body, k.soft, 0.4)], [0.7, k.soft], [1, mix(k.red, k.soft, 0.45)]]), [['M58 53.5 C66 44 80 40 80.5 28', k.dark, 6, 0.42], ['M80.5 28 C81 38 73 46 71 60 C70 74 72 86 80 98', k.red, 3, 0.2]]);
  layer('M29 0 C30.5 12 28 28 26.5 40 C25.5 48 28 52 33 52.2 C38 52 42 50 48 49.6 C53 49.6 56 51.5 58 53.5 C53 49.5 43 48.5 36 56.5 C29 64 23 67.8 17 67.8 C9.5 67.6 5.3 61 5.3 54.5 C5.5 40 18 30 24 20 C27.5 13.5 28.7 7 28.7 0 Z', lin(6, 56, 30, 40, [[0, k.body], [0.5, k.body], [1, mix(k.body, k.dark, 0.6)]]), [['M29 0 C30.5 12 28 28 26.5 40 C25.5 48 28 52 33 52.2 C38 52 42 50 48 49.6', k.dark, 7, 0.75]]);
}

/** Licht dat rond een punt draait, met een harde rand naar links en een schuine vouw rechts. line = [x bij y 0, x bij y 100]. */
function spin(g, w, c, [cx, cy], [l0, l1]) {
  const ring = c.c.split(' ').map(rgb), far = Math.hypot(w, 100), q = g.createConicGradient(Math.PI, cx, cy); // begint links en draait met de klok mee
  ring.forEach((col, i) => q.addColorStop(i / 36, css(col))); g.fillStyle = q; g.fillRect(0, 0, w, 100);
  g.save(); trail(g, [[l0, 0], [w + far, 0], [w + far, 100], [l1, 100]]); g.closePath(); g.clip();
  const m = grid(c.r), W = 48, H = 80, cv = document.createElement('canvas'); [cv.width, cv.height] = [W, H]; const p = cv.getContext('2d'), img = p.createImageData(W, H), at = [0.02, 0.09, 0.2, 0.34];
  const room = Math.max(1, w - Math.min(l0, l1));
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const y = (j + 0.5) / H, x = Math.min(l0, l1) + ((i + 0.5) / W) * room, d = Math.max(0.02, Math.min(0.34, (x - (l0 + (l1 - l0) * y)) / 100)), v = Math.min(5.999, Math.max(0, ((y - 0.05) / 0.92) * 6)), r = Math.floor(v); let k = 0; while (k < 2 && d > at[k + 1]) k++;
    const u = (d - at[k]) / (at[k + 1] - at[k]); img.data.set([...mix(mix(m[r][k], m[r][k + 1], u), mix(m[r + 1][k], m[r + 1][k + 1], u), v - r), 255], (j * W + i) * 4);
  }
  p.putImageData(img, 0, 0); g.imageSmoothingQuality = 'high'; g.drawImage(cv, Math.min(l0, l1), 0, room, 100); g.restore();
  // Links tegen de vouw aan ligt een lichte rand, die naar het midden toe uitdooft
  g.save(); trail(g, [[l0, 0], [l0 - 30, 0], [l1 - 30, 100], [l1, 100]]); g.closePath(); g.clip(); const h = c.h.split(' ').map(rgb), R = 26, one = document.createElement('canvas'); [one.width, one.height] = [96, 100]; const o = one.getContext('2d'), glow = o.createImageData(96, 100), x0 = Math.min(l0, l1) - R, span = Math.abs(l0 - l1) + R;
  for (let j = 0; j < 100; j++) for (let i = 0; i < 96; i++) {
    const y = (j + 0.5) / 100, d = (l0 + (l1 - l0) * y - (x0 + ((i + 0.5) / 96) * span)) / R, v = Math.min(7.999, Math.max(0, ((y - 0.05) / 0.92) * 8)), r = Math.floor(v);
    glow.data.set([...mix(h[r], h[r + 1], v - r), 255 * Math.max(0, 1 - Math.max(0, d)) ** 2.4], (j * 96 + i) * 4);
  }
  o.putImageData(glow, 0, 0); g.drawImage(one, x0, 0, span, 100); g.restore();
}

/** Tekent op een vlak van w x h: het buitenscherm ('cover') of het binnenscherm ('inner'). flip = de Flip, met een staand binnenscherm. */
export function zWall(g, w, h, series, key, side, flip, wide) {
  const k = h / 100, W = w / k; g.save(); g.beginPath(); g.rect(0, 0, w, h); g.clip(); g.scale(k, k);
  if (flip && side === 'cover') { g.translate(W, 100); g.rotate(Math.PI); } // het buitenscherm is bedoeld voor een dichte Flip, met het scharnier boven
  if (series === 8) {
    const c = TINT8[key] ?? TINT8.graphite;
    if (side === 'cover') eight(g, W, c, flip ? [W * 0.505, 1.283, 1.118, -8, 1.22] : W < 55 ? [W / 2, 0.905, 0.99, 0] : [W / 2, 1, 1, 0]);
    else if (wide) { g.scale(W / 132.5, 1); sweepWave(g, key); }
    else if (flip) { g.translate(W * 0.475, 46); g.scale(0.84, 0.78); g.translate(-46, -46); wave(g, key); }
    else { g.scale(W / 90, 1); wave(g, key); }
  } else {
    const c = TINT7[key] ?? TINT7.blue;
    if (side === 'inner') flip ? spin(g, W, c, [W * 0.382, 37.8], [57.9, 17.5]) : spin(g, W, c, [W * 0.384, 39.6], [90, 47.7]);
    else if (!flip) spin(g, W, c, [W * 0.38, 37.7], [61, 16]);
    else W > 100 ? spin(g, W, c, [W * 0.336, 28.4], [99.4, 58]) : spin(g, W, c, [W * 0.357, 40.5], [92.6, 46]); // de Flip7 FE heeft een kleiner scherm
  }
  g.restore();
}
/** Op een licht beeld komt een donkere klok. */
export const darkClockZ = (series, key) => (series === 8 ? key !== 'graphite' && key !== 'green' && key !== 'violet' : key === 'white');
