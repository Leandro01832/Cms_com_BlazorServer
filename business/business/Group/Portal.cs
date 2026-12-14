    using business.business.sistema;

namespace business.business.Group
{    
    public class Portal : BaseModel
    {
        public Portal()
        {
            
        }
        
        public string? Nome { get; set; }
        public string? Descricao { get; set; }
        public string? Pasta { get; set; }
        public string? Arquivo { get; set; }
        public int PosicaoTop { get; set; }
        public int PosicaoLeft { get; set; }
        public int Width { get; set; }
        public string? Html { get; set; }
        public Int64 StoryId { get; set; }
        public virtual Story? Story { get; set; }
        public Int64? CidadePortalId { get; set; }
        public virtual CidadePortal? CidadePortal { get; set; }
        public virtual List<Filtro>? Filtro { get; set; }
        public virtual List<UserProfile>? UserProfile { get; set; }
        public virtual List<Criterio>? Criterio { get; set; }

    }
}
