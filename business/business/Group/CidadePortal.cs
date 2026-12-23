using business.business;
using business.business.Group;

public class CidadePortal : BaseModel
{
    public string Nome { get; set; }
    public string UF { get; set; }
    public string Subdominio { get; set; }
    public int Diametro { get; set; }
    public float Latitude { get; set; }
    public float Longitude { get; set; }
    public virtual List<Portal> Portal { get; set; }
}