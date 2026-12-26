from kit import *
def zub(s,x,y,z,k,m):
    mb=bpy.data.metaballs.new('z');mb.resolution=.06*k;mb.render_resolution=.03*k;mb.threshold=.5;o=bpy.data.objects.new('z',mb);bpy.context.collection.objects.link(o);mb.materials.append(m)
    def e(a,b,c,r,q=(1,1,1)):
        l=mb.elements.new(type='ELLIPSOID');l.co=(x+a*k,y+b*k,z+c*k);l.radius=r*k*1.8;l.size_x,l.size_y,l.size_z=q
    for a in(-.42,.42):
        for b in(-.25,.25):e(a,b,1.75,.42);e(a*.95,b,1.35,.42)
        for j in range(8):t=j/7;e(a*(1-.12*t),0,1.05-t*1.15,.3-.15*t)
    e(0,0,1.3,.45)
