let pts = 0, cash = 0, univ = 0, gold = 0, lvl = 1, exp = 0, expNext = 100, mult = 1;
let hackCount = 0, invMateria = 0, invJessica = false, invSoul = false, invMaquina = false, hasGaster = false, rta;

function updateUI() {
    document.getElementById('puntos').innerText = Math.floor(pts);
        document.getElementById('dinero').innerText = Math.floor(cash);
            document.getElementById('univ-dls').innerText = univ;
                document.getElementById('oro').innerText = Math.floor(gold);
                    document.getElementById('nivel').innerText = lvl;
                        document.getElementById('inv-materia').innerText = invMateria;
                            document.getElementById('inv-jessica').innerText = invJessica ? "SÍ" : "NO";
                                document.getElementById('inv-soul').innerText = invSoul ? "SÍ" : "NO";
                                    document.getElementById('btn-maquina-inv').style.display = invMaquina ? "block" : "none";
                                        document.getElementById('xp-fill').style.width = (exp / expNext * 100) + "%";
                                        }

                                        function gen() {
                                            let n1 = Math.floor(Math.random() * (10 * lvl)), n2 = Math.floor(Math.random() * (10 * lvl));
                                                rta = n1 + n2;
                                                    document.getElementById('pregunta').innerText = `${n1} + ${n2} = ?`;
                                                        if(hasGaster) setTimeout(autoResolve, 200);
                                                        }

                                                        function verificarRespuesta() {
                                                            let v = document.getElementById('respuesta').value;
                                                                if(v === "666") { hackCount++; if(hackCount >= 10) document.getElementById('matrix-console').style.display = 'block'; }
                                                                    if(v.toLowerCase() === "alphys") { mult = 5000; alert("ALPHYS: ¡MODO DIOS x5000!"); }
                                                                        if(parseFloat(v) === rta) {
                                                                                pts += (10 * lvl) * mult; exp += 25;
                                                                                        if(mult > 1 && Math.random() < 0.1) gold++;
                                                                                                if(exp >= expNext) { lvl++; exp = 0; expNext *= 1.5; gold += (lvl * 3); alert("¡NIVEL UP! Rick te dio Oro."); }
                                                                                                    }
                                                                                                        document.getElementById('respuesta').value = ""; updateUI(); gen();
                                                                                                        }

                                                                                                        function puntosACash() { if(pts >= 100) { pts -= 100; cash += 10; updateUI(); } }
                                                                                                        function cashAUniv() { if(cash >= 500) { cash -= 500; univ += 1; updateUI(); } }

                                                                                                        function buySans(item, cost) { if(cash >= cost) { cash -= cost; if(item === 'jessica') invJessica = true; updateUI(); } }
                                                                                                        function buyRick(item, cost) { if(univ >= cost) { univ -= cost; if(item === 'materia') invMateria++; if(item === 'maquina') invMaquina = true; if(item === 'oro') gold += 5; updateUI(); } }

                                                                                                        function donarBillon() { if(univ >= 100) { univ -= 100; document.getElementById('morty-shop').style.display = 'block'; alert("Morty ha abierto su tienda."); updateUI(); } }
                                                                                                        function entregarJessica() { if(invJessica) { invJessica = false; invSoul = true; document.getElementById('btn-soul-sans').style.display = 'block'; alert("Morty: ¡Gracias! Aquí tienes el Alma Encapsulada."); updateUI(); } }
                                                                                                        function darAlmaASans() { if(invSoul) { invSoul = false; hasGaster = true; document.getElementById('btn-soul-sans').style.display = 'none'; alert("Sans: heh, mira cómo resuelvo esto."); updateUI(); } }

                                                                                                        function usarMaquina() {
                                                                                                            if(invMateria > 0) { invMateria--; cash *= 2; alert("MÁQUINA: ¡CASH DUPLICADO!"); updateUI(); }
                                                                                                                else { alert("Falta Materia Oscura."); }
                                                                                                                }

                                                                                                                function h_add(t, v) { if(t === 'pts') pts += v; if(t === 'cash') cash += v; if(t === 'gold') gold += v; updateUI(); }
                                                                                                                function toggleConsole() { document.getElementById('matrix-console').style.display = 'none'; }
                                                                                                                function autoResolve() { document.getElementById('respuesta').value = rta; verificarRespuesta(); }

                                                                                                                gen(); updateUI();
                                                                                                                