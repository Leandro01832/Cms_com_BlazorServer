

namespace business.business.Group
{
    public class PortalDestino : Portal
    {
        /// <summary>
        /// Os dados de portal destino vão ser preenchidos via a API do portal destino,
        /// ou seja, o dono do portal destino vai preencher os dados do portal destino
        /// e vai enviar para o dono do portal origem.
        /// </summary>
        public PortalDestino()
        {
            Ativo = false;
        }
        public Int64? PortalId { get; set; }
        public virtual Portal? Portal { get; set; }

        public string? CidadeDestino { get; set; }

        /// <summary>
        /// Será ativado mediante a um pagamento feito pelo dono do portal, ou seja,
        /// o portal destino só será ativado se o dono do portal destino
        /// pagar para o dono do portal origem.
        /// </summary>
        public bool Ativo { get; set; }
    }
}

